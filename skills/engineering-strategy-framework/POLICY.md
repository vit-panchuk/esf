> Part of the [Engineering Strategy Framework](SKILL.md) contract: standing rules, who owns them and how they are enforced.
> Open it before you set a rule, an owner or a process. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

# Phase 5 --- Set Policy & Operations

Bets decide investments once; policies are **standing decision rules**
that govern every future decision of their class, made when the
strategist is not in the room. "Policy is interpreting your diagnosis
into a concrete plan" (Larson; verified quotes in [LINEAGE.md](LINEAGE.md)) — and a
strategy that stops at bets has not actually decided anything an
organization can follow: readers keep re-litigating the same calls
because nothing standing answers them. This phase compiles the
accepted direction into the **Policy register** (item code **PL**),
each row carrying its own operations.

**PL is not the Observed Strategy Inventory.** The inventory (Phase 2)
is diagnostic — it records what already governs, whether anyone
decided it or not. PL is the decided layer — what shall govern from
here. The two need separate semantics precisely because they can
disagree: every PL row names its **relation to the inventory** —
**reinforces** (often just ratifying an unwritten S row: the cheapest
policy there is), **amends**, **replaces**, or **fills a void** no row
covers. Silent contradiction of a strategy-in-force is how
re-litigation wars start. The lifecycle check closes the loop: a PL
accepted this cycle must surface in the *next* engagement's inventory
as a ratified row that demonstrably governs — its absence there is
Loop 2's acceptance-theater finding.

------------------------------------------------------------------------

## The policy register

One row per policy:

-   **Statement** — the rule, one sentence, written for the
    least-context executor.
-   **Kind** — approval / allocation / direction / guidance:
    -   **Approvals** define the process for a recurring decision —
        who decides, where, how exceptions are granted. Name the
        concrete address ("ask in #ciso", the ML review forum) and
        where prior decisions live, so a requester can calibrate;
        authority may be loaned downward to a forum.
    -   **Allocations** split resources across competing investments —
        "the most concrete statement of organizational priority"
        (Larson). Include one in almost every policy set, explicitly
        or by naming the higher-altitude allocation already in force.
    -   **Direction** mandates how a decision must be made — for
        problems understood clearly, where consistency outranks
        individual judgment.
    -   **Guidance** recommends — for destinations you can name whose
        path needs judgment.
    Direction↔guidance is the stance axis (prescriptive↔permissive)
    wearing decision-rule clothes; approvals and allocations have no
    stance equivalent and are the kinds audits most often find
    missing.
-   **Addresses** — the named diagnosis items (RC/R/D codes) this
    policy solves (`ADDRESSES` edges in the graph).
-   **Relation to the inventory** — reinforces / amends / replaces /
    fills a void (named S rows).
-   **Altitude + stance** — same ordinal axes as the inventory.
-   **State** — **proposed** (drafted by the engagement) or
    **accepted** (approved by the human who runs the skill — see
    *Policy Addressing* below).
-   **Accepted by / Executed by** — see *Policy Addressing* below.
-   **Operations** — the mechanisms that make it real (below), or a
    reference to the PL row hosting a shared mechanism.
-   **Review date.**

------------------------------------------------------------------------

## Setting policy

The steps are pedestrian because Phases 1–4 did the work — policies
are *selected* from the explored solution space, rarely invented:

1.  Review the diagnosis for omissions obvious enough to name.
2.  Select policies that address it — match each policy explicitly to
    the diagnosis items it solves, and keep adding until every top
    item is covered.
3.  Consolidate rows that overlap or adjoin.
4.  **Backtest against the Decision Log**: replay recent logged
    decisions through each proposed policy. A policy that would have
    changed none of them is doing no work.
5.  Mine for conflict, as in diagnosis — emphasize the disagreeing
    perspective without crowding out your own.
6.  Not convinced the approach works → back to Strategy Refinement
    (Phase 4), not forward to rollout.

**Two-way coverage is the gate.** Every policy names the diagnosis
items it addresses, and every top-ranked diagnosis item is either
addressed by some policy or carries an **explicit dated deferment**
("no reasonable mechanism yet; revisit when X"). Deferral is honorable
— letting the organization churn on an intractable problem is not.
Uncovered diagnosis with neither = the strategy is not finished.

**Criteria: applicable and enforced.** Applicable — it navigates
complex, real scenarios, particularly tradeoffs ("we only hire
world-class engineers" fails; a scorecard threshold passes). Enforced
— the organization will actually hold people to it. "Any policy which
you can't determine how to apply, or aren't willing to enforce,
simply won't be useful" (Larson). Leverage is deliberately **not** a
criterion — what matters is that a policy solves part of the
diagnosis (Larson's own demotion of his earlier criterion); the
credit machinery already prices compounding, as a field, never a
gate.

**Mandate sets the enforcement ceiling.** Check every
direction-kind / prescriptive row against the Phase 0 mandate facts:
"Mandates only matter if there are consequences" — a prescriptive
policy whose consequences no named, willing, peer-backed owner will
enforce fails the enforced criterion *by definition*, however right
it is. The repair is Larson's own, not abandonment: downgrade to
guidance and swap in the low-authority sibling mechanisms (advice
forum, nudge, inspection-with-dataset, model-document-share) — or
book it as an unenforceable policy, which is a missing diagnosis
pillar, not a debate to win. Low mandate narrows stance, never
feasibility.

**Effective beats novel.** "With an excellent diagnosis, your
policies will often feel inevitable, and perhaps even boring. That's
great." Truly novel policies are vanishingly rare; a policy merely
novel to this organization gets a condensed loop — collect similar
policies, systems-model the differences, run a testing slice.

**Competing policy bundles are a diagnosis gap.** Multiple live
bundles don't need more refinement — they expose an unsettled
diagnosis (Sorbet-vs-migrate dissolved the moment the resourcing
diagnosis was settled). Align on the diagnosis that invalidates
paths; move the losing alternatives to an appendix — readers of the
final version follow policies, they don't re-run the debate.

**A policy you can't fund or enforce is a missing diagnosis pillar.**
Inspirational-but-unresourced policy is bad policy even where it
would work in a universe that funded it. Don't debate the impractical
option — write the diagnosis line that rules it out.

**Missing peer strategies go into the diagnosis.** When the company
or a peer function has no strategy to align with, record the absence
as a diagnosis row and set policy anyway — waiting for the ideal
upstream policy is how policy work stalls forever. You will never
have the details you want; meaningful leadership requires taking
meaningful risks.

**A policy is engineering credit at the decision layer** — a one-time
investment that makes every future decision of its class cheaper.
Book it in the Credit Ledger like any credit claim: projected until
invocation confirms it, and a policy never invoked by its review date
is an expensive experiment (Loop 2 reclassifies it).

------------------------------------------------------------------------

## Operations --- carried by their policies

"Operations are how a policy is implemented and reinforced. Effective
operations ensure that your policies actually accomplish something"
(Larson). A policy row without operations is a wish with a register
code. Operations are **fields of the policy, not a separate
register** — Larson's own published refactor folds his operations
section into the policies it serves. One caveat survives the fold:
mechanisms **pool** — one review cadence, one nudge pipeline serves
several policies. A shared mechanism is hosted by one PL row and
referenced by the others, and Loop 2 evaluates the *combined* burden
of the mechanism set, never each in isolation.

Mechanisms, in Larson's observed-effectiveness order:

-   **Nudges** — context delivered at the moment of the act, only to
    actual offenders, silent otherwise (the untested-PR manager nudge;
    the cloud-spend acceleration alert). The most effective mechanism,
    and it requires no mandate.
-   **Inspection** — dashboard, threshold alert, or committed script
    plus a named review cadence. The one hard requirement: **it
    cannot silently fail** (kin of the low-detectability rule).
-   **Approval/advice forums** — with a concrete address, visible
    precedent, and — where trust allows — authority loaned down to
    the forum.
-   **Model, document, and share** — the zero-authority adoption
    mechanism: visibly run the approach yourself, document the
    thinking and how to adopt it, share the document; people copy
    what they see succeeding. Slow but mandate-free — and it is how a
    published strategy report itself spreads.
-   **Automation** — the most scalable; user experience is a
    prerequisite of impact, not a nicety.
-   **Deferment** — the explicit, dated "not yet" (see the coverage
    gate).
-   **Documentation** — aim for informational herd immunity (someone
    on each team can apply the policy), not universal recall; use the
    company's standard channels — another knowledge base is the
    illusion of progress.
-   **Meetings** — universal, adequate for almost anything, and
    almost always the most expensive option; iterate toward canceling
    every meeting you start.

**Rubric per mechanism (ordinal, before adopting):** measurability
(leading indicators beat lagging) · adoption cost · user burden ·
provider burden (can the platform team actually sustain it?) ·
**reliance on authority** (does it survive the sponsoring executive
leaving?) · cultural fit. People evaluate these well and then refuse
the verdict — falling in love with a mechanism the organization can't
bear is the observed failure, so accepting the rubric's answer is the
actual discipline.

**Anti-patterns** (usable only with an explanation you actually
believe): top-down pronouncement, education-as-announcement rollouts,
mandatory recurring trainings, "just change the culture."

**Low authority is not low capability.** Every authoritative
mechanism has a lower-authority sibling: binding architecture review
→ advice process; mandatory review → nudge. Authoritative mechanisms
mostly shift accountability without changing behavior. Build the
mechanism and its dataset first — executive support is hard to get
before they exist and easy after.

**Agent-era translation.** The mechanism taxonomy is what the
enforcement ladder executes: a nudge is a harness hook, an inspection
is a scheduled agent sweep whose output cannot silently fail,
automation is the deterministic rung; provider burden is harness
maintenance. In agent-executed delivery most of these mechanisms cost
an Easy-Wins-lane day, not a headcount — price them accordingly.

------------------------------------------------------------------------

## Policy Addressing (dual-addressability)

**The engagement proposes; the human who runs the skill accepts.**
Every PL row is born **proposed**. It becomes **accepted** only when
the human running the skill approves it in-session (AskUserQuestion,
or their explicit confirmation on the draft) — the agent never
promotes its own policy, however strong the evidence. A report may
ship with proposed rows, labeled as recommendations awaiting
acceptance; an agent-accepted policy is a fabricated mandate.

Every PL row carries two fields:

-   **Accepted by** — the named human owner who ratified it, with a
    date. Acceptance is the human verb: judgment, trade-offs,
    accountability for one-way doors.
-   **Executed by** — the address where it runs: a human process, an
    agent-harness rule (AGENTS.md, a skill, a prompt), or a
    deterministic check (lint, CI gate). **A policy with no address is
    a wish.**

Climb the **enforcement ladder** as far as the policy allows:
prose norm → agent-harness instruction → deterministic check. Each
rung up raises compliance: in-context instructions are followed
probabilistically and degrade as context grows; a CI gate is a single,
unchanging definition of the rule.

The fine rungs are harness engineering's **earliest-durable-owner
hierarchy**: prompt → doc/runbook/skill → reviewer → type/API shape →
lint/test/policy gate → architecture. Address each policy to the
earliest owner that makes the rule durable, and when a policy climbs,
**retire the downstream validators the new owner makes redundant** —
two owners for one rule is sync debt, and the stale one will be the
one an agent finds first.

Stance sets the required rung: a permissive policy can live as a
prose norm — it needs little-to-no enforcement — but the more
prescriptive the policy, the higher it must climb. A prescriptive
policy left as prose is the acceptance-theater case the Loop 2 sweep
exists to catch.

**Executor is not a stable property.** Work addressed to a human ends
up fully or partially delegated to an agent anyway — the owner pastes
the policy into their agent, asks it to draft the response, hands it
the ticket. So partition by **accountability** (which stays human),
never by intended executor, and write every policy for the
least-context executor: self-contained, assumptions explicit, no
reliance on hallway context. The vague parts of a strategy will
eventually be interpreted by an agent that wasn't in the room.

**The human rendering is authoritative; machine renderings are derived
from it.** When they diverge, the machine layer is the bug —
regenerate it from the accepted policy; don't hand-patch the
divergence into legitimacy. Maintaining the two renderings
independently is sync debt.
