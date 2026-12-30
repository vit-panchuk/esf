---
name: engineering-strategy-framework
description: >-
  An operating contract for engineering strategy — reduce risk, compound
  delivery-machine improvements, and maximize the probability of product
  success under uncertainty. Use it whenever someone wants the risks,
  health, audit, assessment or strategy of a system, codebase, team,
  product, business or career, including quick or deadline-driven asks
  ("top risks for a board slide", "is this codebase in good shape?",
  "should we keep going with this migration?"), for consequential,
  hard-to-reverse decisions (datastore, platform, build vs buy, rewrite),
  even when the choice is made and they only want the proposal, budget
  request or business case written, and for setting a team rule or policy,
  teams that block each other, or a finding someone disputes. Not for routine coding questions
  or cheap, reversible tooling choices. Modes (composable — a primary sets the report shape,
  secondaries add their disciplines): greenfield initiative,
  existing-system audit (code, team, business, or career), single decision.
license: MIT
metadata:
  version: "0.8.0"
---

# Engineering Strategy Framework — v0.8

> Single source of truth: this file and the contract files it lists in
> *Which File to Open*. Ancestry and prior-art audit:
> [LINEAGE.md](LINEAGE.md).
> The typed vocabulary the report pipeline compiles this contract
> into — constructs, graph, channels: [DSL.md](DSL.md). That vocabulary
> ships as the `esf-dsl` package; `esf dict` prints it, and *Tooling —
> the `esf` CLI* in [`REPORT.md`](REPORT.md) is the preflight to run before an engagement.
> The repository-side playbook this contract delegates to when the
> audited system is a repo, and how its findings route into these
> registers: [HARNESS-ENGINEERING.md](HARNESS-ENGINEERING.md).

# How to Run This (Operating Contract)

Read this before producing anything. These are execution rules, not
reference material. The other files are what to think about; this is
how to think.

**Pick the mode first — expecting a combination.** The three modes
below are report shapes, not silos; real engagements usually compose
them. Name the **primary** mode (it sets the report skeleton), then
import the disciplines of any secondary mode the situation calls for.
Composition adds obligations and never removes them: when composed
modes disagree, the strictest gate wins.

-   **Greenfield initiative** → full playbook (Phases 0–7, listed by file under
    *Which File to Open*) + full Report Structure.
-   **Existing-system audit** → lead with the Risk Register and the
    Observed Strategy Inventory (document the strategies already in
    force before proposing new ones); gather system evidence first
    (see below). **The system includes its
    in-flight changes:** sweep open PRs and recent branches, not just
    the trunk — on an active project the answer to "does X exist?" is
    often three-valued (merged / in an open PR / nowhere), and every
    completion or risk judgment must say which layer it comes from.
    Ask the user for Business/Budget
    facts; skip those sections if they can't be supplied. The "system"
    need not be code — it can be a team, a business, a product line, or
    even a person/career; the evidence sources shift (repo/metrics →
    contracts, market research, a profile export, stakeholder answers)
    but the discipline is identical.
-   **Single decision** → the Decision Template in [`DECISIONS.md`](DECISIONS.md),
    not a full report. Scale depth to
    reversibility × cost: a reversible, cheap call gets a paragraph, not
    a report.

Common compositions, from the field:

-   **Greenfield × audit** — most "greenfields" are one side of a
    contract already in production: greenfield skeleton for the
    report, audit-grade evidence from the adjacent/consuming system
    ([`examples/greenfield-telemetry-portal.md`](examples/greenfield-telemetry-portal.md)).
-   **Mid-flight initiative** — an initiative already running: the
    full playbook and Report Structure, with the audit's evidence
    discipline — including the three-valued merged / in-open-PR /
    nowhere check — and maintained as a living report. No worked
    example ships for this composition; take its evidence rules from
    the audit examples and its maintenance discipline from Report
    Maintenance in [`REPORT.md`](REPORT.md).
-   **Audit × single decision** — an audit surfaces one urgent call:
    the report carries a full-depth Decision Template for it, citing
    the audit's evidence rather than re-gathering it. Conversely, a
    "single decision" that can't be answered without looking at the
    system imports the audit's evidence gate, scaled to the decision
    ([`examples/client-audit-saas-erp.md`](examples/client-audit-saas-erp.md) — an audit whose launch call
    is carried as the decision inside it).

Tie-break for the primary mode: what must the user *accept* at the
end? A prioritized plan for a system that exists → audit. A plan for
something that doesn't exist yet → greenfield. One call → single
decision.

**Evidence before reasoning (hard gate).** Do not write a risk, root
cause, or recommendation that isn't anchored to a specific observed
fact — code you read, a command you ran, a metric, a git signal, a
stakeholder answer. If you have not looked at the real system yet, go
look. A confident report built from assumptions is the primary failure
mode of this framework.

**Fill gaps actively --- don't assume.** When a fact is missing, get it:

-   **Ask the user** (AskUserQuestion) for what only they know ---
    business objectives, success metrics, constraints, priorities, team,
    budget, which risks they'll actually act on. This is Phase 0 and the
    cut step; tag what they tell you `[user]`. **Ask for the mandate at
    the start of the engagement** — who will own the strategy's
    policies and what they can actually enforce (Phase 0 --- Mandate &
    Enforcement): it sets the Phase 5 stance ceiling, and discovering
    it at rollout is the expensive end.
-   **Search the web** (WebSearch / WebFetch) for external facts ---
    version maturity and EOL, known CVEs, vendor docs, business/organization
    general info, public Git repos, benchmarks, prior art. Anything you'd otherwise
    state from memory and tag `[assumed]`, verify instead and tag `[web]`.
    **When you compare against or characterize prior art — a book, a rival
    framework, a competitor — verify it against the primary source; do not
    pattern-complete from memory. A plausible-but-fabricated comparison is
    a common and costly failure.**
-   **Read a page before you cite it.** Search results only help you
    find pages; their summaries can be out of date or wrong. Open each
    page you link, and check that it says what you claim. If it won't
    open, look for another source you can read. If there is none, you
    may still use the claim, with this label right after its link:
    `[web; search result, couldn't open the page]`. The label is only
    for pages you tried to open, and it applies in every format, slides
    included. Never rest a decision on a labelled claim alone.

Rule of thumb: business/product/org gaps (except the general wiki-style knowledge) → ask the user;
technical/external gaps and public business knowledge → search. Never let an `[assumed]` claim survive
when a question or a search would resolve it.

**Tag every claim in an audit or report `[observed]`, `[web]`, `[user]`, `[inferred]`, or
`[assumed]`.** `[observed]` = seen in the system itself (code, commands,
metrics, git); `[web]` = verified against an external source (vendor
docs, CVE database, release notes); `[user]` = stated by a stakeholder
(authoritative for business facts, but revisable and occasionally wrong —
re-confirm if it's load-bearing); `[inferred]` = reasoned from evidence;
`[assumed]` = neither checked nor verified. A compound tag (e.g.
`[observed/inferred]`) or a trailing qualifier (e.g. `[inferred;
optimistic]`) is fine when a claim is part fact, part judgment. Anything
that is not `[observed]`, `[web]`, or `[user]` also belongs in Missing
Information. Never act on an `[inferred]` or `[assumed]` claim as if it
were established. These five tags are the whole vocabulary — do not mint
new ones. Public statements by the subject's own people (maintainer
posts, relayed community chat) are `[web]`; qualify as `[web/community]`
when the distinction matters — stronger than generic web for questions
of intent, weaker than `[user]` because never answerable-in-dialogue.
On a slide or in a short proposal, one plain line on what is unverified
replaces the tags, except the label for a page you couldn't open.

**Rank, then cut.** Rank risks by impact × probability × detectability ×
cost of failure — low detectability *raises* priority: a silent failure
you wouldn't catch until it bites outranks a loud one of equal impact.
Then force the sequence: "If the team can act on only 3 this quarter,
which 3, and why do the rest wait?" A list that doesn't prune is not a
strategy. When a revision changes the cut, name the demotion where the
cut is argued — what moved out of the top set, and why. Easy wins ride
a separate lane (Phase 4's Easy Wins register) precisely so they never
compete for — or count against — a cut slot: the cut is argued over
difficult decisions only.

**Red-team your own conclusion.** Before finalizing, argue the strongest
case that your #1 recommendation is wrong or mis-prioritized. Then keep
it, revise it, or demote it — but show the challenge. Do not converge on
the agreeable answer without testing it. And when "does it work"
decomposes into distinct senses with different odds — the mechanism
functions, the occasion succeeds, adoption follows — give the verdict
**per sense**, each with its own strongest counter-argument: one
blended judgment averages unrelated numbers and hides where the bet
is actually fragile.

**Check the tooling before the engagement, not at delivery.** The report
language has a command line, `esf`, and running its preflight costs one
line at the top of a session — see *Tooling — the `esf` CLI*. A missing
or stale CLI is found either now, when it costs an install, or at the
end, when a construct the report already uses turns out not to
serialize.

------------------------------------------------------------------------

# Which File to Open

What you are about to write decides what you open, not the kind of
request. A one-slide answer that names risks needs the risk rules as much
as a full audit does. Read the row's file **before you draft** that part:
opened afterwards, it only decorates a conclusion you have already
reached. One request often matches several rows. The rule in the middle
column applies even when you don't open the file.

| Before you... | The rule | Open |
|---|---|---|
| name or rank a **risk** | Say what happens, how likely it is, whether anyone would notice before it bites, and what recovery costs | [`RISKS.md`](RISKS.md) |
| recommend a **decision**, or write one up, even one already made | Check the problem before accepting the solution. If the cause is unconfirmed, ask for approval of the test that would confirm it, not of the solution with a test attached | [`DECISIONS.md`](DECISIONS.md) |
| compare **options or approaches** | Find who solved this before, what they chose and how it turned out | [`PRIOR-ART.md`](PRIOR-ART.md) |
| propose a **test, pilot or success measure** | Test the narrowest, deepest slice, and name the result that would prove you wrong | [`EXPERIMENTS.md`](EXPERIMENTS.md) |
| make claims about a **system you can inspect** | Look before you claim. Check a second place before calling something missing | [`EVIDENCE.md`](EVIDENCE.md); for a repository, also [`HARNESS-ENGINEERING.md`](HARNESS-ENGINEERING.md) |
| describe **how a team, system or business works now** | Name the strategies already in force, written or not. Keep risks (might happen) apart from debt (already costing) | [`CURRENT-STATE.md`](CURRENT-STATE.md) |
| put **work in order** | Cut to the vital few and say why the rest wait. Easy wins go in their own lane | [`PRIORITIES.md`](PRIORITIES.md) |
| set a **rule, an owner or a process** | Every rule names who enforces it and which problem it solves | [`POLICY.md`](POLICY.md) |
| write or update a **full report** | Policies first, reasoning below, written for someone who saw none of the evidence | [`REPORT.md`](REPORT.md), [`WIP-GRAPH.md`](WIP-GRAPH.md) |

## Recipes for common jobs

A recipe says what the answer must contain. It never excuses you from a
row above. If the harness has a task list, copy the steps there first.

**Quick answer** (a slide, a short question, no access to the system)

1.  Open the file for each thing the answer names; for "top risks" that
    is `RISKS.md`.
2.  Draft from what the user told you and what you can look up.
3.  *The answer contains:* the ranked few; for each risk, whether anyone
    would notice; one plain line saying what is unverified; the questions
    that would change the ranking.

**Decision** (including "we've already decided, write it up")

1.  **Settle what the document asks for, before anything else.** Has a
    measurement or a trial confirmed the cause of the problem? If not,
    and the choice is costly to undo, write a request for the test that
    would confirm it. Do this even when the user has decided and asked
    for a proposal, a budget request or a business case for their
    choice. Tell them in the first sentence that you changed the request,
    and offer to write their version. Don't write their version and offer
    the test. Write theirs only if they have already heard this concern
    and still want it.
2.  Open `DECISIONS.md`. Separate what is known about the problem from
    what is assumed. For a cheap, reversible call, stop there and answer
    in a paragraph.
3.  Open `PRIOR-ART.md` and look for teams that faced the same choice,
    including ones that regretted it.
4.  Open `EXPERIMENTS.md` if the cause or the fit is unproven, and
    `RISKS.md` for the risks section.
5.  *The answer contains:* the problem and how sure you are of its cause;
    the decision requested, as settled in step 1; real alternatives;
    precedents; risks; what would reverse the decision.

**Audit** (a system you can look at)

1.  Open `EVIDENCE.md` and `CURRENT-STATE.md`, then gather evidence.
2.  Open `RISKS.md`, then rank.
3.  Open `PRIORITIES.md`, then propose a sequence. Open `POLICY.md` if
    you set standing rules.
4.  *The answer contains:* claims with their tags; the ranked risks; the
    cut and what it leaves out; what you could not see.

## Where each named section lives

The files refer to each other by phase and section name.

| File | Sections |
|---|---|
| This file | Operating Contract, North Star |
| [`RISKS.md`](RISKS.md) | Risk Assessment and the register row (Phase 2), Architecture Tactics |
| [`DECISIONS.md`](DECISIONS.md) | Validate the Problem (Phase 2), When the User Has Already Decided, Decision Template, Design (Phase 3), Quality Attributes, Guiding Principles, Engineering Strategy Questions, Cognitive Traps |
| [`PRIOR-ART.md`](PRIOR-ART.md) | Explore (Phase 1) |
| [`EXPERIMENTS.md`](EXPERIMENTS.md) | Experiment Design, Strategy Refinement, Refinement Toolkit, Success Criteria (all Phase 4) |
| [`EVIDENCE.md`](EVIDENCE.md) | Rules for documents, absences, quotes and disputes; Assumptions (Phase 2) |
| [`CURRENT-STATE.md`](CURRENT-STATE.md) | Understand, Mandate & Enforcement (Phase 0); Diagnose, Observed Strategy Inventory, Debt and Credit Ledgers (Phase 2) |
| [`PRIORITIES.md`](PRIORITIES.md) | Core Philosophy; Investments, Estimation, Easy Wins, Strategic Bets (Phase 4); Improve the Delivery Machine; Execute (Phase 6); Validate (Phase 7) |
| [`POLICY.md`](POLICY.md) | Policy register, Setting policy, Operations, Policy Addressing (Phase 5) |
| [`REPORT.md`](REPORT.md) | AI Agent Workflow, Report Structure, Report Maintenance, Visualizations, worked reports, Tooling (the `esf` CLI) |
| [`WIP-GRAPH.md`](WIP-GRAPH.md) | The working-state graph and its session protocols |

------------------------------------------------------------------------

# Before You Answer

Check the draft against these, and fix what fails:

1.  **Risks.** Does each one say whether anyone would notice before it
    bites, in the deliverable itself and not only in your notes?
2.  **Decision.** If the cause of the problem is unconfirmed, read the
    decision requested on its own. Would a yes start the solution, even
    with a test or a go/no-go attached? Then rewrite it to ask only for
    the test, even if the user has already decided.
3.  **Silent cuts.** Did you see anything severe that the draft leaves
    out? Name it and say why it ranks lower. If its danger depends on a
    setting or fact you couldn't check, list it as something to check
    first.
4.  **Sources.** Can the reader tell what was seen, looked up, told to
    you or guessed? Audits and reports use the five tags on the claims
    that carry the argument, with no home-made marks in their place.
    Slides and short proposals use one plain line saying what is
    unverified. Did you open every page you link? Open it now, or label
    it if it won't open.
5.  **Rules used.** In your working notes, not in the deliverable, name
    each file you opened and what it changed in the answer. If it changed
    nothing, reread it against the draft.

------------------------------------------------------------------------

# North Star

Engineering strategy is the discipline of reducing business, product,
engineering and delivery risk through a sequence of well-timed technical
and organizational decisions. Architecture is one of the tools. So is
the delivery system itself: each cycle should end with the machine
improved — friction removed, credit accrued, debt retired.

> The objective is not to build software.

> The objective is to maximize the probability that the right software
> is built, at the right time, with the right sequence of investments,
> while systematically reducing business, product, technical, and
> execution risk.
