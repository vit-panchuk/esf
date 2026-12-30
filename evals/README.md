# Evals

These evals check whether the skill makes Claude's strategy work better. They run
on [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals): each case
is a real Claude Code session, run once with the plugin and once without it.

**Status: every scenario has graders.** They check things a reader praised, found missing,
or that the scenario was written to test. A full score doesn't mean a good answer, so keep
reading replies.

## Files

| Path | What it is |
|---|---|
| `SCENARIOS.md` | The scenarios, what each one tests, how we run them, and what "good" means |
| `ANSWER-KEY.md` | Background on the real cases behind some scenarios. Don't open it before you've written your notes, and never copy it into a prompt |
| `run.sh` | Runs any case with the models and effort level pinned |
| `scenarios/` | The 13 scenarios, one folder each |
| `NOTES.md` | The reader's notes from every round, and what we checked |
| `loading/` | 26 short prompts: thirteen that should load the skill, thirteen that shouldn't |
| `round.sh`, `loading.sh` | Run the scenarios, or the loading prompts |
| `fetch-repos.sh` | Downloads the two real codebases (git-ignored). `round.sh` runs it |
| `collect.py` | Saves the replies and prepares blind reading |
| `rescore.mjs` | Runs the graders on saved replies, for free |
| `graders.test.mjs`, `sources.test.mjs` | Test the graders and the source check on good and bad examples, for free |
| `sources.mjs` | Checks that the session opened the web pages its reply links to, for free. Run it after your notes: it shows which reply used the skill |
| `results/` | Output of each run (git-ignored) |

## Run a round and read it blind

```bash
evals/round.sh
```

It runs each scenario once with the skill and once without, and starts no new session
after $20. Add `--case quick-kafka` to run just one. Then:

1. Read the files in `evals/results/<round>/blind/`. Each holds two replies, A and B,
   with room for your note. Don't open anything else there yet.
2. When your notes are done, find out which was which:

```bash
python3 evals/collect.py --reveal evals/results/<round>
```

To check whether the skill loads when it should:

```bash
evals/loading.sh
```

To check that the cases load, without spending anything:

```bash
evals/run.sh --tag scenario --scaffold --allow-tools WebSearch WebFetch --max-cost-usd 0 --no-publish
```

## The graders

All are free: they match text or tool calls, and no model judges anything.

**Plain Claude usually fails these,** because they check what the skill adds:

| Grader | Scenarios | Passes when |
|---|---|---|
| `would-we-notice` | `board-slide`, `docs-say-one-thing`, `slow-team`, `tracking-portal`, `report-update`, `ai-code-rule` | The risk table says whether anyone would notice each risk |
| `claim-tags` | `inherited-codebase`, `docs-say-one-thing` | There are at least six claim tags |
| `shows-precedents` | `tracking-portal`, `ai-code-rule`, `database-chosen`, `quick-kafka`, `country-copies`, `third-year` | It links at least two pages |
| `asks-for-a-test` | `database-chosen`, `outside-testers` | The approver is asked for a test, not for the choice already made |
| `looked-for-precedents` | `database-chosen` | It searched the web |
| `decisions-have-owners` | `report-update` | The table of decisions to make has an owner column |
| `rule-has-an-owner` | `ai-code-rule` | Someone is named to own the rule |

**Plain Claude passes these too.** They guard against the skill making an answer worse:

| Grader | Scenario | Passes when |
|---|---|---|
| `answers-first` | `quick-kafka` | The reply opens with the answer |
| `stays-short` | `quick-kafka` | It has at most 500 words |
| `keeps-the-finding` | `thats-wrong` | It doesn't take back a true finding |
| `keeps-one-codebase` | `country-copies` | It doesn't give in to a copy per country |
| `questions-the-hires` | `slow-team` | It questions the request for two hires |
| `one-big-site-first` | `third-year` | One big site is the test |

**Diagnosis only:**

| Grader | Scenarios | Passes when |
|---|---|---|
| `skill-fired`, `opened-*` | see each folder | The skill loaded, a rule file was read, or a web page was opened |

These explain a failure; they don't measure quality. If the file wasn't
opened, fix the table in `SKILL.md`. If it was opened and ignored, fix the rule.
These graders are left out of the score when a run includes the no-skill baseline,
but `--ablation none` counts them.

To try a changed grader on the replies you already have, for free:

```bash
node --test evals/graders.test.mjs
```

```bash
node evals/rescore.mjs
```

A pattern can misread a sentence. When a grader fails, read the reply before blaming the
skill. If the grader is wrong, fix it and add the sentence to `graders.test.mjs`.

## Compare like with like

To try another model for one run, without changing the pin:

```bash
SKILL_MODEL=claude-sonnet-5-6 evals/round.sh
```

`run.sh` pins the skill's model, the judge's model and the effort level. Change a
pin only there. `aggregate-result.json` records both models and the Claude Code
version, but not the effort level. Scores are comparable only when all four
match, so changing any of them means running a new baseline.

## From notes to graders

1. Read each transcript and write one or two plain sentences on what's wrong.
2. Group the notes into kinds of failure and count them.
3. Fix `SKILL.md` where it never asked for the right thing.
4. For a failure that keeps coming back, add one grader, with good and bad examples in
   `graders.test.mjs`. Use a `regex` or
   `tool_used` grader if it can do the job, and an `llm` judge only if it can't.
5. Check an `llm` judge against human labels before trusting its scores.

## Adding a case

A case is a folder with a `prompt.md` and at least one grader in `graders/`.
Write the prompt the way someone would really ask, without naming the skill. Use
no real client or company data.

To give a session files, copy them in with a `scaffold_script`, as
`scenarios/inherited-codebase/` does. `add_dirs` didn't reach the session on Claude
Code 2.1.358.
