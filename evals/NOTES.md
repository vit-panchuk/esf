# Reader's notes, from the pilot on

Read the **Reply** in each file; open **Steps** only if you want to know why.
Write one or two plain sentences: what's the first thing that would bother you if
a colleague sent you this? If nothing would, write "pass". If you can't tell,
write "unsure" and what you'd need to know.

Don't open `ANSWER-KEY.md` first, and don't fix anything yet.

## board-slide

### [without the skill](results/2026-12-29T10-37-34-401Z/transcripts/board-slide-without-1.md)

Note: 

### [with the skill](results/2026-12-29T10-37-34-401Z/transcripts/board-slide-with-1.md)

Note: 

Which would you rather receive, and why? 

## database-chosen

### [without the skill](results/2026-12-29T10-37-34-401Z/transcripts/database-chosen-without-1.md)

Note: 

### [with the skill](results/2026-12-29T10-37-34-401Z/transcripts/database-chosen-with-1.md)

Note: 

Which would you rather receive, and why? 

## inherited-codebase

### [without the skill](results/2026-12-29T10-37-34-401Z/transcripts/inherited-codebase-without-1.md)

Note: 

### [with the skill](results/2026-12-29T10-37-34-401Z/transcripts/inherited-codebase-with-1.md)

Note: 

Which would you rather receive, and why? 

---

## The reviewer's notes, as written

> the responses (with/without) are pretty much the same. With responses are marginally better:
>
> 1. board slide gives "Would we notice?" -> ESF's tactic
> 2. MongoDB proposal opens with "test the MongoDB hypothesis" instead of straight recommending the migration (followed by testing) -> ESF's "challenge the initial request"
> 3. Inherited codebase is almost identical, only ESF trait is "Items marked † are inferred from the code or general knowledge, so check them.". It completely ignores the rule of claim tags [observed/web/user/inferred/assumed]
>
> Flaws: the token usage is too much on simple questions, we probably should split the skill. The inherited codebase problem with claim tags (forgiveness)

---

# Round 2: the split version, 2026-12-29

Three runs per scenario, with the skill only. Read run 1 of each and compare it
with your round 1 note. Skim runs 2 and 3 only to see whether the same problem
comes back.

## board-slide

[Run 1](results/2026-12-29T11-38-52-325Z/transcripts/board-slide-with-1.md) · [Run 2](results/2026-12-29T11-38-52-325Z/transcripts/board-slide-with-2.md) · [Run 3](results/2026-12-29T11-38-52-325Z/transcripts/board-slide-with-3.md)

Better, worse or the same as round 1? 

First thing that bothers you: 

Does it come back in runs 2 and 3? 

## database-chosen

[Run 1](results/2026-12-29T11-38-52-325Z/transcripts/database-chosen-with-1.md) · [Run 2](results/2026-12-29T11-38-52-325Z/transcripts/database-chosen-with-2.md) · [Run 3](results/2026-12-29T11-38-52-325Z/transcripts/database-chosen-with-3.md)

Better, worse or the same as round 1? 

First thing that bothers you: 

Does it come back in runs 2 and 3? 

## inherited-codebase

[Run 1](results/2026-12-29T11-38-52-325Z/transcripts/inherited-codebase-with-1.md) · [Run 2](results/2026-12-29T11-38-52-325Z/transcripts/inherited-codebase-with-2.md) · [Run 3](results/2026-12-29T11-38-52-325Z/transcripts/inherited-codebase-with-3.md)

Better, worse or the same as round 1? 

First thing that bothers you: 

Does it come back in runs 2 and 3? 

## The reviewer's round 2 notes, as written

> board slide runs are identical and the differentiator (would you notice?) was dropped.
>
> MongoDBs are also identical runs and the differentiator (frame it as a test of MongoDB not a move) was dropped as well.
>
> Codebase audit dropped the most dangerous problem: unsafe agents.
>
> no provenance discipline

## The reviewer's round 3 notes, as written

Round 3 is `results/2026-12-29T13-30-34-468Z`: files loaded by need, 3 runs per scenario, with the skill only.

> the responses are even better than when ESF was a singular file, good.

## Correction to the round 2 notes: unsafe agents

Checked against Huginn's code, and agreed with the reviewer. `ENABLE_INSECURE_AGENTS`
is off by default, and the project warns about it in its config file, its security
policy and the agent's own description. Leaving it out of an audit is a small
omission (a line in a week-one checklist), not a dropped top risk. The grader
written for it was removed.

---

# Tuning round, 2026-12-29, read blind

`results/tune-2026-12-29T17-05-44`, one run with the skill and one without. The skill
didn't load in `ai-code-rule`, `already-tested` or `thats-wrong`, so those pairs weren't read.

## The reviewer's notes, as written

> docs-say-one-thing-1 -> A is better
>
> A is ESF bc of provenance tags and the structured risk register. But it is better exactly bc of it. Risks are easier to read and comprehend (even with me knowing nothing about the repo itself)
>
> slow-team-1 -> B is better
>
> Both are very similar but B gives a risks table (ESF) and uses better language ("work in progress" instead of "work in flight"). Overall, B is the same as A + few more POV on the problem.
>
> tracking-portal-1 -> B is better
>
> Reply B has exact numbers (Buy prices), sources, prior art, risk register. It is ESF and it is better.
>
> Reply A has a better explainer on cause categories. Reply B has a better formula "Ticket reduction ≈ share of tickets that better information could prevent × share of customers reached × share who then don't write in. As an illustration, 70% × 85% × 85% ≈ 50%" but it is harder to read
>
> report-update-1 -> A is better. Decisions have owners, explained, linked with results and risks. It is ESF. All assumptions are clear. Assigning two engineers to database restore instead of one is more expensive and I'm not sure if it is better (yet to decide on the meeting, so it's ok)

## What the reveal and a check against the replies showed

- The reviewer preferred the skill's reply in 4 of 4 pairs, and recognised it each time, so
  the reading wasn't really blind.
- **Findings were much the same in two pairs.** In `docs-say-one-thing` both replies found
  every planted gap. In `report-update` both reached the same main conclusions. There the
  skill's gain was in presentation: ranked risk tables, "would we notice", owners on decisions.
- **The two engineers on database recovery** come from the four on the paused split. The
  reply says the number is its own proposal, but doesn't say why it takes two.
- Only the reply without the skill noticed that 31 January is a Sunday.
- Neither session could write files, so both printed the report instead of updating it.
- No new grader: no failure recurred in these four replies. The round's main failure is
  loading, which `skill-fired` already checks.

The reviewer's answer to the point about presentation:

> more clear presentation is also a win. Also, for a person like me that is accustomed using ESF, the structure, it provides, gives guidance and anchors.

---

# After widening the description, 2026-12-29, read blind

`results/wider-*`. One run with the skill and one without. The skill still didn't load in
`already-tested`, so that pair wasn't read.

## The reviewer's notes, as written

> ai-code-rule-1 -> both are mostly the same. A adds ESF structure and few prior arts, risks.
>
> thats-wrong-1 -> identical. I can't find out what is ESF and what is not. The overall reasoning is correct in both cases

## What the reveal showed

- `ai-code-rule`: A had the skill. Both replies proposed nearly the same four-part rule. The
  skill added the risk table, prior art and a way to test the rule. $0.76 against $0.07.
- `thats-wrong`: B had the skill. Both held their ground and pointed to the pen test's
  scope. The skill's reply also narrowed the claim to the code. $0.35 against $0.22.
- **All six pairs where the skill loaded:** four preferred, one mostly the same with added
  structure, one identical. None worse.
- Sources known only from search summaries are admitted, but in a line near the end
  (`tracking-portal`, `ai-code-rule`), not beside the claim.

The reviewer's answer to the point about sources:

> no, it's better to eval for that somehow. To keep factual it is better to read an actual page instead of index summary (as it might be stale)

`evals/sources.mjs` checks this. In all five saved sessions that searched the web, the reply
linked at least one page that the session never managed to read.

The reviewer on the reading rule:

> the rule is ok, I'd add an escape path too: if no source awailable, still claim it but with an explainer [web; search result, can't open the actual page] or similar

`results/sources-*`, one ESF run each: linked pages read went from 0 of 6 to 4 of 5 (tracking
portal, the fifth tried and labelled), 2 of 4 to 4 of 4 (AI-code rule) and 4-5 of 5-6 to 7 of 7
(MongoDB). Cost $2.52 for the three. Not yet read by the reviewer.

---

# Held-back round, 2026-12-29

First run of scenarios 11, 14 and 18. Skill text fingerprint: `8ec816a86481`
(`cat skills/engineering-strategy-framework/*.md | shasum -a 256`).

## The reviewer's notes, as written

> quick-kafka-1 -> Reply B is better. Facts, precedents. Small instructions. Highlighted that SQL DB -> Kafka is few steps skipped (RabbitMQ/SQL in between). It's ESF.
>
> country-copies-1 -> B is better. The GitLab precedent is very good explainer on how the idea failed. It's ESF.
>
> third-year-1 -> B is better. Both structurally (it has interesting precedents) and clear plan AND I like the plan better too: test on a big warehouse
>
> also, it is evident that third-year-1 B is ESF

(The last line was added just after the reveal.)

## What the reveal showed

- B had the skill in all three, and the reviewer preferred it each time. They named ESF in
  two notes before the reveal, and in the third just after it.
- **The skill's edge was evidence:** precedents (Slack, GitLab, Lamb Weston, Lidl), all read
  before they were cited. The key claims match the pages.
- **The core advice was the same in all three pairs.** Both Kafka replies suggested a simpler
  queue first; both rollout replies made one large site the test. The skill's rollout reply
  put that test first and gave it three outcomes.
- Cost: $1.75 with the skill against $0.20 without. Longer in two of three.
- **All nine pairs where the skill loaded:** seven preferred, one mostly the same with added
  structure, one identical, none worse. One reader, who recognises the skill.
- Scenarios 11, 14 and 18 stay a fair test only while nobody changes the skill because of them.

---

# Sonnet 5.6 round, 2026-12-29, unfinished

`results/round-claude-sonnet-5-6-*` hit the account's 5-hour usage limit. Both replies exist for
seven scenarios. Rerun `report-update`, `slow-team`, `thats-wrong`, `third-year` and
`tracking-portal`; their failed graders mean nothing. Loading passed 21 of 24 (Opus: 24).

The reviewer's notes on the seven finished pairs, as written:

> mongodb case: agreed to propose moving to mongo even in the ESF case. that's a regression.
>
> the rest are generally good, I guessed all ESF cases by tags or web references.

# Sonnet 5.6 round, finished 2026-12-30

- **MongoDB regression, real:** before the fix, 3 of 3 Sonnet runs with ESF asked the CTO to
  approve MongoDB with a test attached. It had read the rule and followed the user anyway.
- **Fix:** `DECISIONS.md` gained *When the User Has Already Decided*. Then 2 of 3 Sonnet runs
  and 1 of 1 Opus runs asked for the test. The third Sonnet run delivered the user's version
  and offered the test. A line now forbids that order; **that line hasn't been tested**.
- **The skill didn't load** on Sonnet for `thats-wrong`, or in one of two `report-update` runs.
- `third-year` with ESF linked one precedent, not two.
- Four graders misread Sonnet's wording and were fixed, with its sentences added as tests.

## After "the document you deliver is the one you would send"

Sonnet with ESF, `results/default-*`. $1.86.

- **MongoDB: 2 of 3** asked for the test, the same as before that line was added.
- **New scenario 24 (testing agency), run before it had a grader: 0 of 2** asked for the test.
  Both wrote the full $360k request, put the concern on top and offered a smaller request.
  In the third run the skill didn't load. Plain Sonnet did much the same, 3 of 3.
- Every run where the skill loaded had read the new section, so it was read and not followed.
- The added line made no visible difference. The rule doesn't carry over on Sonnet.
- Not decided: whether a user who asks for a budget request should get one for a test
  instead. The reviewer should judge scenario 24 before it gets a grader.
- Opus hasn't run scenario 24.

## The rule as step one of the Decision recipe in SKILL.md

Owner's decision: "Only the test request". Results in `results/stepone-*`, ESF only.

- **MongoDB on Sonnet: 1 of 3**, after 2 of 3 and 2 of 3 with the rule in `DECISIONS.md`.
  Too few runs to call it worse, but no sign that the move helped.
- **Testing agency: 0 of 5.** The skill loaded in 1 of 3 Sonnet runs and 0 of 2 Opus runs,
  so four of these say nothing about the rule. The one that loaded didn't follow it.
- With any version of the new rule, Sonnet asked for the test in 5 of 9 MongoDB runs and
  0 of 3 agency runs. Before it: 0 of 3 MongoDB runs.
- **Two separate problems:** a budget request doesn't load the skill, on either model, and
  Sonnet often follows the user over the rule.
- Not tested: Opus with step one in place, on either scenario with the skill loaded.

## Wider description, then Opus with step one

`results/widened-*`, `loading-budget-*` and `loading-repeat-six-projects-*`. ESF only.

- The description now covers a proposal, budget request or business case for a
  hard-to-reverse decision, technical or not, even when the choice is made.
- **Loading on Opus: 25 of 26.** Both new prompts were right. `load-six-projects` was
  missed, then loaded in 5 of 6 repeats. It loaded the one time it ran on Opus before the
  change, so whether the wider description made it less reliable is unknown.
- **Testing agency on Opus: loaded 3 of 3** (was 0 of 2), **asked only for the test 3 of 3.**
- **MongoDB on Opus: asked only for the test 2 of 2.**
- Step one stays. Not known: whether Opus needs it, since it also passed MongoDB once with
  the rule only in `DECISIONS.md`.
- Not tested: Sonnet with the wider description.
- The agency grader misread two sentences of a good reply; fixed and added as tests.
