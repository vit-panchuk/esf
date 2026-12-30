"""Turn the newest eval result into readable files, one per session.

Usage: python3 evals/collect.py [results-dir]            save the transcripts
       python3 evals/collect.py --blind [results-dir]    also prepare blind reading
       python3 evals/collect.py --reveal [results-dir]   say which reply was which

Needs a run made with --keep-temp. Writes <results-dir>/transcripts/:
<case>-<arm>-<run>.md (the reply, then every step) and the raw .jsonl.
--blind also writes <results-dir>/blind/<case>-<run>.md, with the two replies in
random order and room for a note. It never overwrites a file there.
"""
import argparse
import json
import pathlib
import random
import shutil
import sys

RESULTS = pathlib.Path(__file__).resolve().parent / "results"


def text_of(content):
    if isinstance(content, str):
        return content
    return "\n".join(b.get("text", f"[{b.get('type')}]") for b in content or [])


def render(events):
    steps, reply, model = [], "", "?"
    for e in events:
        if e.get("type") == "system" and e.get("subtype") == "init":
            model = e.get("model")
        elif e.get("type") == "result":
            reply = e.get("result") or f"[no reply: {e.get('subtype')}]"
        elif e.get("type") in ("assistant", "user"):
            content = e["message"]["content"]
            for b in [] if isinstance(content, str) else content:
                if b["type"] == "text":
                    steps.append(f"**{e['type']}:** {b['text']}")
                elif b["type"] == "tool_use":
                    steps.append(f"**tool `{b['name']}`:** `{json.dumps(b['input'])[:600]}`")
                elif b["type"] == "tool_result":
                    out = text_of(b.get("content"))
                    more = f"\n[... {len(out) - 1500} more characters in the .jsonl]" if len(out) > 1500 else ""
                    steps.append(f"**result:**\n\n~~~~\n{out[:1500]}{more}\n~~~~")
    return model, reply, steps


def write_blind(out, replies):
    """replies: {(case, run): {"prompt": str, "with": {...}, "without": {...}}}"""
    folder = out / "blind"
    folder.mkdir(exist_ok=True)
    key_file = folder / ".key.json"
    key = json.loads(key_file.read_text()) if key_file.exists() else {}
    for (case, n), pair in sorted(replies.items()):
        name = f"{case}-{n}"
        page = folder / f"{name}.md"
        if page.exists():
            print(f"kept {page.name}: it may hold your notes")
            continue
        if "with" not in pair or "without" not in pair:
            print(f"skipped {name}: one of the two replies is missing")
            continue
        order = random.sample(["with", "without"], 2)
        key[name] = {
            letter: {"arm": arm, "cost": pair[arm]["cost"], "words": len(pair[arm]["reply"].split())}
            for letter, arm in zip("AB", order)}
        page.write_text(
            f"# {name}\n\n## Your note\n\nBetter (A, B or same): \n\nWhy: \n\n"
            f"What bothers you in the better one: \n\n## Prompt\n\n{pair['prompt']}\n\n"
            + "\n\n".join(f"---\n\n# REPLY {letter}\n\n{pair[arm]['reply']}" for letter, arm in zip("AB", order))
            + "\n")
    key_file.write_text(json.dumps(key, indent=1))
    print(f"Read these first: {folder}\nThen: python3 evals/collect.py --reveal {out}")


def reveal(out):
    for name, sides in json.loads((out / "blind" / ".key.json").read_text()).items():
        print(name)
        for letter, s in sides.items():
            label = "with the skill" if s["arm"] == "with" else "without the skill"
            print(f"  {letter}: {label:<18} ${s['cost']:.2f}, {s['words']} words")
    print(f"To check the replies' web sources: node evals/sources.mjs {out}")


def main():
    args = argparse.ArgumentParser()
    args.add_argument("results", nargs="?", type=pathlib.Path)
    mode = args.add_mutually_exclusive_group()
    mode.add_argument("--blind", action="store_true")
    mode.add_argument("--reveal", action="store_true")
    args = args.parse_args()
    out = args.results or max((p.parent for p in RESULTS.glob("*/aggregate-result.json")),
                              key=lambda d: (d / "aggregate-result.json").stat().st_mtime)
    if args.reveal:
        reveal(out)
        return 0
    data = json.loads((out / "aggregate-result.json").read_text())
    dest = out / "transcripts"
    dest.mkdir(exist_ok=True)
    missing = 0
    replies = {}
    for case in data["cases"]:
        for arm, runs in case["arms"].items():
            for n, run in enumerate(runs or [], 1):
                name = f"{case['name']}-{arm}-{n}"
                trace = pathlib.Path(run.get("tracePath") or "/nonexistent")
                if not trace.is_file():
                    which = case["name"] if args.blind else name
                    print(f"MISSING transcript: {which} (error: {run.get('error')})")
                    missing += 1
                    continue
                shutil.copyfile(trace, dest / f"{name}.jsonl")
                events = [json.loads(l) for l in trace.read_text().splitlines() if l.strip()]
                model, reply, steps = render(events)
                (dest / f"{name}.md").write_text(
                    f"# {case['name']}, {arm} the skill, run {n}\n\n"
                    f"{model} | {run.get('turns')} turns | {run.get('durationSeconds')}s | "
                    f"${run.get('costUsd') or 0:.2f} | {len(reply.split())} words | error: {run.get('error')}\n\n"
                    f"## Prompt\n\n{case.get('promptMarkdown', '')}\n\n## Reply\n\n{reply}\n\n"
                    f"---\n\n## Steps\n\n" + "\n\n".join(steps) + "\n")
                pair = replies.setdefault((case["name"], n), {"prompt": case.get("promptMarkdown", "")})
                pair[arm] = {"reply": reply, "cost": run.get("costUsd") or 0}
                if not args.blind:
                    print(f"{name}: {len(reply.split())} words, {run.get('turns')} turns, ${run.get('costUsd') or 0:.2f}")
    if args.blind:
        write_blind(out, replies)
    else:
        print(f"Read them in {dest}")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
