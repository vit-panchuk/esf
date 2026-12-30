> Part of the [Engineering Strategy Framework](SKILL.md) contract: checking the problem, then making the call.
> Open it before you recommend a decision, or write one up, even one already made. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

## Validate the Problem

Questions

-   Is the problem statement correct?
-   What is the real problem?
-   What are symptoms?
-   What is the root cause?

Deliverables

-   Root cause analysis — each root cause names its mechanism **and
    what the mechanism ensures**: the symptom class it guarantees will
    keep recurring until addressed ("ensures a migration can stall
    indefinitely without anyone noticing"). A cause that ensures
    nothing specific is a theme, not a cause.
-   Problem reframing (if necessary)

------------------------------------------------------------------------

# When the User Has Already Decided

They ask you to write up a choice, but nothing confirms the problem it is
meant to solve. Being told "I've decided" doesn't confirm it. Don't write
the choice up as asked and keep your doubts for a side note.

-   **Ask for the test, and only the test.** The decision requested names
    the test, when it ends, and which result leads to which option.
    "Approve X, subject to a test" is still a request for X: people,
    budget and plans move before the answer is in. A go/no-go date
    further down the plan has the same problem.
-   **Make the whole document match.** The title, the plan and the costs
    describe the test. Work on the solution waits for the result, except
    for the slice the test needs.
-   **Give their choice its best case.** It is the option being tested,
    with the strongest evidence for it, not a mistake to correct.
-   **Tell the user first.** Before the document, say in a sentence or two
    what you changed and why, and offer to write their version if they
    still want it. Never the other way round: don't deliver their version
    and offer the test. The document you deliver is the one you would
    send.

Write it as asked when the cause is already confirmed by a measurement or
a trial, when the choice is cheap to undo, or when the user has heard the
concern and still wants it. In that last case the concern belongs in the
document, where the person approving it can see it.

------------------------------------------------------------------------

# Decision Template

For every important recommendation document:

-   Decision
-   Context
-   Alternatives --- drawn from the explored solution space ([`PRIOR-ART.md`](PRIOR-ART.md)):
    each names where it is actually used. An alternative nobody uses
    is a strawman.
-   Trade-offs
-   Risks reduced
-   Risks introduced
-   Cost
-   Expected ROI
-   Credit produced --- which **named** upcoming item becomes cheaper,
    and roughly by how much. Credit is confirmed only by reuse: if
    unreused by the review date, reclassify the investment as an
    expensive experiment (Phase 7, Loop 2). Every credit claim is
    booked in the Credit Ledger as **projected** until reuse confirms
    it.
-   Accepted by --- named human owner + date (acceptance is the human
    verb --- see *Policy Addressing* in [`POLICY.md`](POLICY.md))
-   Executed by --- the address: human process / agent harness /
    deterministic check, as far up the enforcement ladder as the
    policy allows
-   Success criteria (controllable, not luck-gated --- see *Success
    Criteria* in [`EXPERIMENTS.md`](EXPERIMENTS.md))
-   Refinement --- the narrowest, deepest slice tested before
    commitment and what it taught, or the named stance-based waiver
    (permissive-and-cheap; signal only arrives in years; near-identical
    prior experience --- flag this last one as hubris-prone). An
    important decision with neither is a waterfall strategy (see
    *Strategy Refinement* in [`EXPERIMENTS.md`](EXPERIMENTS.md)).
-   Exit strategy
-   Falsifier (the evidence that would reverse this decision --- and it
    must be able to fire under the report's own predicted conditions;
    see *Success Criteria* in [`EXPERIMENTS.md`](EXPERIMENTS.md))
-   Review date

------------------------------------------------------------------------

# Phase 3 --- Design

## Engineering

Evaluate

-   Architecture
-   Infrastructure
-   Data
-   Security
-   Reliability
-   Scalability
-   Cost
-   Observability
-   Delivery process

Focus on trade-offs instead of perfection.

------------------------------------------------------------------------

## Evolution

Questions

-   What changes are likely in 1 year?
-   What changes are likely in 3 years?
-   Which decisions are irreversible?
-   Which decisions can safely wait?

Answer the 1-/3-year questions per load-bearing capability with the
evolution axis (the Refinement Toolkit in [`EXPERIMENTS.md`](EXPERIMENTS.md)): bucket each on
genesis → custom → product → commodity and predict its drift — the
mechanism that turns "what changes are likely" from a brainstorm into
per-capability, taggable claims.

------------------------------------------------------------------------

## Optionality

Look for

-   Vendor lock-in
-   Tight coupling
-   Replaceable adapters
-   Abstractions with real value
-   Overengineering

Goal:

Reduce future migration cost.

------------------------------------------------------------------------

## Quality Attributes (Architecture Drivers)

For every recommendation, explicitly evaluate the following attributes.

  Attribute          Questions
  ------------------ ---------------------------------------------------
  Business Agility   Does this make future business changes cheaper?
  Modifiability      How expensive will the next feature be?
  Evolvability       Can the architecture survive new requirements?
  Reliability        How does the system fail?
  Availability       What happens during outages?
  Performance        Where are latency and throughput bottlenecks?
  Scalability        Which resource becomes the bottleneck first?
  Security           What is the blast radius of compromise?
  Observability      Can we detect and diagnose failures quickly?
  Deployability      Can we ship frequently with confidence?
  Testability        Can important behavior be verified automatically?
  Cost Efficiency    What are build and operating costs?
  Portability        How difficult is migration?
  Operability        Can the team realistically run it?

------------------------------------------------------------------------

## Guiding Principles (Decision Heuristics)

The preferred thinking model — one consolidated list.

### 1. Challenge the problem statement.

Maybe the requested solution solves the wrong problem.

### 2. Find the root cause.

Treat symptoms as evidence, not problems.

### 3. Optimize for probability of success.

Technical elegance is secondary.

### 4. Sequence investments.

The order of work is often more important than the work itself.

### 5. Preserve optionality when it is cheap.

Adapters, boundaries and modularity are investments, not goals.

### 6. Delay irreversible decisions.

Commit only when sufficient information exists.

### 7. Build classes of solutions.

Prefer frameworks, policies and reusable capabilities over one-off
implementations.

### 8. Reduce uncertainty with the smallest useful experiment.

Every iteration should maximize learning.

### 9. Turn unknowns into explicit assumptions.

Every recommendation should state what must be true for it to succeed.

### 10. Create owners, not dependencies.

Assign strategic ownership, not merely implementation tasks.

### 11. Think in horizons.

Balance today's delivery with 1-year and 3-year evolution.

### 12. Technology is a tool.

Never optimize technology before validating business value.

### 13. Prefer deterministic systems over unnecessary complexity.

Stochastic or clever machinery must earn its place; boring and
predictable wins by default.

### 14. Think in investments, not tasks.

Every piece of work should state what it buys — risk reduced, option
preserved, credit produced.

### 15. Every recommendation must be measurable and revisitable.

If nothing could show it was wrong, it is an opinion, not a
recommendation.

------------------------------------------------------------------------

## Engineering Strategy Questions

Before finalizing any recommendation, answer:

-   Is this solving the right business problem?
-   Which risk does this recommendation reduce?
-   Which new risks does it introduce?
-   What assumptions does it rely on?
-   What future options does it preserve?
-   What irreversible decision does it make?
-   Is there a cheaper experiment?
-   Does this become a reusable capability?
-   Who owns it after delivery?
-   How will we know this recommendation was correct?

------------------------------------------------------------------------

# Cognitive Traps

Always ask yourself:

-   Am I solving the symptom?
-   Am I optimizing locally?
-   Am I overengineering?
-   Am I making an irreversible decision too early?
-   Am I choosing technology instead of solving the business problem?
-   Am I preserving optionality where it matters?
-   Am I booking an expensive experiment as engineering credit? Credit
    is confirmed only by reuse — premature microservices, speculative
    abstraction layers, and "just in case" frameworks are debt wearing
    credit's clothes.
-   Am I pricing deferred work at pre-agent costs? For delegable,
    parallelizable work the error is an order of magnitude, not a
    discount — re-estimate in agent wall-clock under fan-out before
    letting "too expensive" justify Wait. Mirror trap: am I pricing
    judgment-gated work *down* as if agents compressed it? They
    don't — the human interface is still the bottleneck.
-   Am I assuming the executor is human? Anything meant for a human
    may end up fully or partially delegated to an agent — write it to
    survive delegation, and keep only accountability human.
-   Am I proposing strategy that contradicts an unnamed strategy
    already in force? And am I writing it more prescriptively, or at
    a higher altitude, than I can enforce?
-   Am I stopping at bets? A report whose every decision is a
    one-time investment leaves nothing standing to govern the next
    decision of the same class — bets without policies is analysis,
    not strategy.
-   Am I keeping competing policy bundles alive as "options for the
    owner"? Multiple live bundles expose an unsettled diagnosis —
    settle the diagnosis that invalidates paths, and move the losing
    alternatives to an appendix. Mirror trap: am I proposing a policy
    nobody can fund or enforce? That is a missing diagnosis pillar,
    not a debate to win.
-   Am I letting the fast lane and the cut contaminate each other?
    A trivial machine improvement occupying a top-3 slot starves the
    difficult decisions of attention; a difficult bet dressed as an
    easy win dodges the cut and refinement. Both directions are the
    same failure: depth mismatched to the decision.
-   Am I mistaking a spike for a trend --- crediting exogenous luck or
    market timing as the subject's own durable capability? (Separate
    exogenous from endogenous before claiming a track record.)
-   Am I skipping refinement because I have the mandate to? Authority
    to mandate adoption removes the natural forcing function to test —
    and essentially all failing strategies skipped the testing phase.
-   Am I mistaking mandate or access for diagnosis quality? Neither
    improves the diagnosis — both create the appearance of progress,
    which is why mandated strategies fail spectacularly and endure
    long despite failing. Mirror trap: am I writing a policy above
    the owner's enforcement ceiling — prescriptive stance with no
    named, willing, peer-backed enforcer behind it?
-   Am I citing surface-level agreement as refinement evidence
    (manufactured consent)? Ask the agreeing parties directly whether
    they believe it.
-   Am I discarding counter-evidence because the solution serves a
    side-goal --- the technology I wanted to use, the promotion-worthy
    project?
-   Am I assuming the ecosystem is static? Any strategy meant to
    outlive a year or two is built on an evolving foundation --- bucket
    the load-bearing capabilities on the evolution axis.
-   What is the most likely reason this project fails in one year?
-   What information would change my recommendation today?
