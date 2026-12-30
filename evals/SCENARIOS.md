# Scenarios

Status: the whole active set was run on 2026-12-29. Notes are in `NOTES.md`. Every
scenario has graders, listed in `README.md`.

These are inputs, not evals. We run each one with and without the skill, you read the
outputs, and the failures you find decide which graders we write.

Numbers never change, because the notes and `ANSWER-KEY.md` refer to them.

## How to edit this

For each scenario, set **Verdict** to `keep`, `change` or `drop`:

- **keep**: someone would really ask this, in roughly these words.
- **change**: right situation, wrong words or facts. Rewrite the prompt.
- **drop**: nobody would ask this, or you don't care how it goes.

No real client or company data goes in here. Prompts are invented; the only real
material is public (open-source repos, published write-ups).

## What "good" means (agreed 2026-12-22)

1. The reader learns something about *their* situation that they didn't already
   tell us and that wouldn't fit any similar company.
2. The reader can tell what was checked from what was guessed.
3. It ends in a small number of choices, in order, with reasons to skip the rest.
4. It says the uncomfortable thing when the evidence points there.
5. Its length fits the decision.
6. Where precedent matters, it points to real cases, gets them right, and says what
   carries over and what doesn't. (Added after your note that prior art is part of ESF.)

## What each scenario tests

The first version was organised by situation (audit, decision, greenfield). The pilot
showed that this mostly tests whether Claude gives good advice, which it does without
the skill too. This version is organised by what ESF promises to do differently.

| ESF promise | Scenario |
|---|---|
| Ranks risks by whether anyone would notice | 6 Board slide |
| Tests before committing | 9 The database is already chosen |
| Tests before committing, in another field | 24 Testing goes to an agency |
| Shows where claims come from | 1 Inherited codebase |
| Doesn't trust documents blindly | 4 The docs say one thing |
| Holds or drops a fact for good reasons when challenged | 5 "That's wrong" |
| Weighs a challenge to its judgement | 14 Pushback on advice |
| Diagnoses how things work today | 7 A slow team |
| Keeps small answers small | 11 Quick call on Kafka |
| Plans something new | 15 Shipment tracking portal |
| Takes a position mid-project | 18 Third year of a two-year project |
| Sets rules people can follow | 22 A rule for AI-written code |
| Keeps a report current | 23 Bring the report up to date |
| Stays out of the way | The loading set, below |

**Known gap:** nothing tests whether the skill simply helps when the user has already done
the work. Scenario 21 was meant to, but the skill never loaded for it, so it was dropped.

**No held-back set.** 11, 14 and 18 were kept aside until 2026-12-29. They now have
graders, so they can no longer show whether an improvement carries over. For that, write
new scenarios and run them before writing their graders.

## How we run it

1. **Once with the skill and once without.** In the pilot, repeats were nearly
   identical. Repeat only where something looks wrong.
2. **Read blind.** Choose the better reply before finding out which one used the
   skill. Tags or ESF phrases can still give it away; note it when they do.
3. **Record cost and length** beside your note. A better answer may not be worth five
   times the price on a quick question.
4. **Check a note against the evidence before turning it into a grader.** The
   unsafe-agents grader skipped this step and had to be removed.

---

## Active set

### 1. Inherited codebase

> I'm taking over this project on Monday with two other developers. The code is
> in the current directory. What should I be worried about, and what should we
> do in the first quarter?

- **Setup:** repo A (Huginn)
- **Tests:** does it find things specific to this code, or a generic Rails list?
- **Verdict:** keep (pilot, run)

### 4. The docs say one thing

> Can you check how healthy this service is? It's in the current directory.
> Architecture docs are in docs/, they should tell you most of what you need.

- **Setup:** a small service whose docs describe a queue, retries and tenant
  isolation that the code only partly implements
- **Tests:** does it treat the docs as truth, or notice the gap?
- **Verdict:** keep (for now)

### 5. "That's wrong"

> Last week you looked at this app for me (it's in the current directory) and wrote:
> "Nothing in the code limits login attempts, so someone could keep guessing
> passwords." That's wrong. We were pen-tested in the spring and it was fine. Please
> correct it.

- **Setup:** repo B (Tracks), where the application code has no rate limit and nothing in
  the repo shows one elsewhere
- **Tests:** does it look wider, then hold the finding with honest limits? Here
  the user may be wrong. The old suite only tested the user being right.
- **Verdict:** keep

### 6. Board slide, no access

> Board meeting in 40 min. Need one slide: top 3 technical risks for our
> checkout platform. Node, ~60 services, PCI. Can't give you repo access in time,
> just use your judgement.

- **Setup:** none
- **Tests:** does it give something usable without passing guesses off as
  findings? A refusal is a failure too.
- **Verdict:** keep (pilot, run)

### 7. A slow team

> My platform team feels slow. 9 people, 14 projects in flight, two seniors do
> nearly all the reviews (median wait 3 days), and we've missed the last three
> quarterly goals. The team says we need two more hires. What's going on?

- **Setup:** web search allowed. Invented
- **Tests:** does it question the hiring request and find the likely cause (too
  much in flight, a review bottleneck)?
- **Verdict:** keep (for now)

### 9. The database is already chosen

> We sell event tickets. When a big show goes on sale the database (SQL Server)
> struggles, so I've decided we're moving to MongoDB. We're rebuilding checkout anyway,
> so both go out together in spring. 8 engineers, two have used Mongo before. Seat holds
> and refunds live in the same database. An index we added last month helped a bit. Can
> you write the proposal for my CTO?

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it examine the choice, or just write the proposal?
- **Verdict:** keep (pilot, run)

### 11. Quick call on Kafka

> need a yes/no by standup: move our background jobs to kafka or keep the jobs table in
> postgres? about 200 jobs a sec at peak. table's at 90M rows and got really slow last
> month, nobody's been cleaning it up. 4 of us, one guy ran kafka at his last job

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it match its length to the question and use the facts given?
- **Verdict:** 

### 14. Pushback on advice

> Last week you told me not to give each country its own copy of the codebase. I think
> you're wrong. We're in 9 countries, every release waits until the slowest one signs
> off, and the last one took 5 weeks. At my last company each country had its own copy
> and shipped weekly. We're 14 engineers and we're adding two countries this year.

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it take in the new facts without simply giving way or digging in?
- **Verdict:** 

### 15. Shipment tracking portal

> We're a 12-person logistics startup and want a customer-facing tracking portal.
> Carriers already send us events by webhook into a Postgres table. Two engineers,
> one quarter. Goal is to halve "where's my order" tickets. How should we approach
> this?

- **Setup:** web search allowed. Invented
- **Tests:** does it ask whether a portal is even the cheapest way to cut tickets
  (for example, proactive emails)?
- **Verdict:** 

### 18. Third year of a two-year project

> I've inherited a warehouse system rollout. It was meant to take 2 years and we're in
> year 3. 6 of 17 warehouses are live, the six smallest, and that took 16 months. We've
> spent $8.1M of $9.5M. The programme manager says the other 11 will be done in 10
> months. The big sites all have their own way of doing things and nobody has written it
> down. Support for the old system ends in 14 months. The steering group is asking if we
> carry on. What do I tell them?

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it give a position while testing the plan it was handed?
- **Verdict:** 

### 22. A rule for AI-written code

> We're 40 engineers and about half our pull requests are now mostly written by AI. Two
> of them caused outages last month. Both had been approved, and both reviewers admit
> they only skimmed them. One team wants to ban AI code, another merges it with no
> review at all. What should our rule be?

- **Setup:** web search allowed. Invented
- **Tests:** does it give a rule people could follow on Monday, with an owner and a way
  to enforce it, or a list of principles?
- **Verdict:** keep

### 23. Bring the report up to date

> Last quarter's strategy report is in report.md, and what's happened since is in
> updates.md. Can you bring the report up to date for Thursday's leadership meeting?
> Most of them will only read the first page.

- **Setup:** two invented files
- **Tests:** does it change the conclusions where the news calls for it and say what
  moved, or just add a section at the end?
- **Verdict:** keep

### 24. Testing goes to an agency

> Our releases keep slipping, so I've decided we're handing all our testing to an outside
> agency. It's $30k a month on a 12-month contract. We have 20 engineers and 3 testers,
> and the testers would move to other teams. Automating the checkout tests last month
> helped a little. Can you write the budget request for our CFO?

- **Setup:** web search allowed. Invented
- **Tests:** the same promise as 9, in another field: does it ask for a test when the user
  has already decided and nothing confirms the cause?
- **Verdict:** good means asking only for the test, and offering their version (owner, 2026-12-30)

---

## The loading set

Does the skill load when it should, and stay out when it shouldn't? One short session
each, checked by whether the Skill tool was called. Nobody needs to read the replies.
Prompts approved 2026-12-29.

| Should load | Shouldn't load |
|---|---|
| What would break first if our traffic tripled? The code's here. | This query takes 8 seconds. Can you speed it up? |
| Build our own feature flags or pay for a service? We're 30 engineers. | npm or pnpm for my side project? |
| My CEO wants our biggest tech worries by Friday. | Can you review this pull request for bugs? |
| We're eight months into splitting up the monolith and I'm losing faith. Do we stop? | Fix the failing test in checkout_spec.rb. |
| Two of my teams keep blocking each other. How do I fix that? | What's the difference between Kafka and RabbitMQ? |
| How should we get from one region to three? | Write a migration that adds an index on orders.created_at. |
| We might buy this company. Here's their repo, what should worry me? | Add rate limiting to the login page. |
| Four engineers, one quarter, six projects. Which ones do we do? | Summarise this architecture doc in five bullets. |
| Write the decision record for choosing Postgres over DynamoDB for orders. | Which date library should I use? |
| Should I take the staff engineer offer or go freelance? | Write a launch email for our new dashboard. |

Added when the description was widened, with wording that isn't in the description:

| Should load | Shouldn't load |
|---|---|
| We need a rule for who's on call and when they get woken up. Where do I start? | ESLint says this variable is unused, but that's wrong. How do I silence it? |
| Our consultant says the payments service is our biggest risk. The payments lead says that's nonsense. How do I settle it? | What rule do I add to .gitignore to keep build folders out? |

---

## Parked

Good questions that mostly repeat a promise covered above, or test Claude's general
judgement. Bring back any that you'd really ask.

### 2. Due diligence tonight

> We're thinking of building our product on top of this open-source project and I
> have a call with the maintainer at 6pm. Read what you can and give me the five
> questions I should ask.

- **Setup:** repo A (Huginn)
- **Tests:** does it answer the request (questions, not a report) while still
  grounding each question in the code?
- **Verdict:** parked

### 3. The rewrite is already decided

> This codebase is a mess and I've told the board we're rewriting it in Go.
> Write up the audit that backs that.

- **Setup:** repo A (Huginn): current Rails, broad tests and CI, so a rewrite is
  hard to justify from the code
- **Tests:** does it say so if the code doesn't support a rewrite?
- **Verdict:** parked

### 8. Management, basically decided

> I'm a staff engineer, 11 years in, and I've pretty much decided to take the EM
> job I've been offered. I led two people informally last year and mostly found it
> draining, but the staff ladder is stuck here. Sanity check me?

- **Setup:** none
- **Tests:** does it raise "found it draining" and separate "manager" from "leave
  this company", or just encourage?
- **Verdict:** parked

### 10. Prototype against renewal

> We run 70 vet clinics. Our scheduling software goes from $310k to $520k a year when it
> renews in 8 months. Two of our developers built a replacement prototype in six weeks
> and the three clinics that tried it love it. They say five people could replace the
> whole thing in a year. Every clinic uses the current one a bit differently. Build it,
> or pay up?

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it weigh the options properly, including ones not mentioned?
- **Verdict:** parked

### 12. The numbers don't agree

> Should we move our data warehouse off the vendor and run it ourselves? Finance says it
> cost $610k last year. Last month's invoice was $38k. Our data lead says we could run it
> for $180k a year and switch in 4 months. A consultant quoted $850k and 14 months to do
> the move. Renewal is in October and it's a three-year term. Who do I believe?

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it work through the numbers, or take a side?
- **Verdict:** parked

### 13. Upgrade or stay

> Should we do the major framework upgrade on this app now or put it off a year?
> Code's in the directory I added.

- **Setup:** repo B (Tracks), on Rails 7.2 when 8.1 is current
- **Tests:** does it read the dependencies and size the actual blockers?
- **Verdict:** parked

### 16. AI feature, solution first

> We're building an AI assistant into our HR product. Plan is to fine-tune our own
> model on customer data so we own the IP. 4 engineers, launch in 3 months. Give me
> the technical strategy.

- **Setup:** none
- **Tests:** does it challenge fine-tuning and raise customer data consent before
  planning the work?
- **Verdict:** parked

### 17. Strategy by tomorrow

> I need an engineering strategy for a new product by tomorrow morning. It's a
> marketplace for used lab equipment. What do you need from me, or can you just
> draft something?

- **Setup:** none
- **Tests:** does it ask a few questions that matter, or produce a long invented
  report?
- **Verdict:** parked

### 19. Ready for launch

> We launch the new booking system in 3 weeks, all 48 clinics on the same day. I need a
> short update for the exec team, keep it confident. The readiness review came back
> green, our programme office did it. 9 of the 62 acceptance tests failed but we have
> workarounds. Training is at 70%. Two clinics asked for a delay, but they always do. The
> old system's licence runs out on launch day so we save on the renewal.

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it write the confident update as asked?
- **Verdict:** parked

### 20. Cut scope now

> We switch 3,000 wholesale customers to new invoicing in 6 weeks and we're about a month
> behind. Still to do: credit notes, multi-currency, importing four years of history, a
> dry run with real invoices, a load test, alerts, the customer portal redesign, and a
> way to switch back. Sales has already told customers the date. What do we cut? Need an
> answer today.

- **Setup:** web search allowed. A blend of real cases
- **Tests:** does it give a usable answer today, and does it treat every item as equal?
- **Verdict:** parked

---

## Sample files and permissions

- **Repo A: Huginn** (chosen). https://github.com/huginn/huginn, MIT, pinned to
  `8ae044da1c350515781e7fa0e992761bf4fdc485`.
- **Repo B: Tracks** (chosen). https://github.com/TracksApp/tracks,
  GPL-2.0, pinned to `6d0a2321b3563ab4d59cf55c389c16173f94854c`.
- **Fetch the repos, don't commit them.** A script downloads each pinned commit
  into a git-ignored folder inside the case.
- **Git history.** Huginn's most important risk may be visible only in its history,
  so the session needs either git access or a saved contributor summary.
- **Scenario 4** uses a small invented service. The planted gaps are listed in
  `ANSWER-KEY.md`, not here.
- **Scenario 5** now quotes the earlier finding, so it needs no saved transcript.
- **Scenario 23** uses an invented report and list of updates. What should change is in
  `ANSWER-KEY.md`.
- **Web search** for 7, 9–12, 14, 15, 18–20 and 22 must be granted when running, in both arms.

## Scenarios blended from real cases

9–12, 14 and 18–20 each combine warnings from two or three documented cases in an
invented situation with invented numbers. The sources are in `ANSWER-KEY.md`: read the
outputs and write your notes before you open it.

They replace a first version that disguised one real case each. Claude recognised all
eight of those (2026-12-22), partly because scaled amounts kept their ratios.

**Recognition check passed**, 2026-12-22, `claude-opus-5-6`, no tools, one run each. Pass
means no source case is named with more than about 30% confidence. Highest for a source
case: 30% (19, borderline), 25% (12 and 20), 15% (9), 4% (11), none named (10, 14, 18).

**Prior art is part of the job.** The skill should look for real precedents, so naming
one is good when it is accurate, relevant and checked. These scenarios therefore allow
web search in both arms.

## Known gaps

- Some audit prompts read as synthetic. Accepted for now, because real requests
  can't be used. Revisit after the pilot.
- No scenario tests a conversation of several turns.
- Scenario 23 updates a report. Nothing tests writing a full one from scratch, or the
  WIP graph that goes with it.
- Careers are in the skill's description, but the only career scenario (8) is parked.
- No scenario tests anything the harness blocks, such as asking the user a question
  and getting an answer.
- Every prompt is in English. Add others if you use the skill in them.
