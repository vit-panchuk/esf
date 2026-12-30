> Part of the [Engineering Strategy Framework](SKILL.md) contract: ordering the work, running it and learning from it.
> Open it before you put work in order. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

# The Playbook

> Designed for humans and AI agents alike — a cognitive framework, not
> a checklist.

------------------------------------------------------------------------

# Core Philosophy

The goal is **not** to design the "best architecture".

The goal is to:

-   Understand the business objective.
-   Identify the biggest sources of uncertainty.
-   Reduce the most important risks.
-   Preserve optionality where it is inexpensive.
-   Invest engineering effort in the correct order.
-   Build systems that evolve gracefully.
-   Transfer ownership to the team.
-   Continuously validate assumptions and adjust the strategy.
-   Improve, each cycle, the system that produces the product — not
    only the product.

Strategy does not increase engineering effort; it increases the
**return** on engineering effort. Because delivery is iterative,
removed friction and better decisions compound across cycles — the
effect is invisible in any single iteration and decisive over dozens.
This is kaizen applied one level up: continuous improvement of the
delivery machine itself, not just of the work passing through it.

Strategy has two audiences with different verbs: it is **accepted by
humans** (judgment, trade-offs, accountability) and **executed —
increasingly — by agents** that never attended the all-hands. The old
transmission chain from strategy to execution ran on culture and
osmosis; an agent's only channel is explicit context. A strategy only
humans can read no longer governs the work.

------------------------------------------------------------------------

# Phase 4 --- Prioritize

## Engineering Investments

For every initiative ask:

-   Does it reduce a major risk?
-   Does it unlock future work?
-   Does it produce valuable information?
-   Does it improve delivery speed?
-   Does it increase optionality?
-   Does it make the *next* cycle cheaper for a **named** upcoming
    item — or only "the future" in general? (Unnamed beneficiaries are
    how expensive experiments get booked as investments.)

------------------------------------------------------------------------

## Estimation Discipline (agent era)

Estimates are sequencing inputs, and most inherited ones are stale.
Two regimes with opposite failure modes:

-   **Delegable, parallelizable, well-specified work** — spec suites,
    mechanical migrations, codemods, coverage backfills. Estimate it
    in **agent wall-clock under fan-out**, not developer-days: the
    error of a pre-agent estimate on this class is an order of
    magnitude, not a discount (field data 2026-07-23: a coverage
    roadmap priced at 2–3 agent-days ran as parallel sub-agents in
    about an hour). Any Wait/defer justified by a pre-agent estimate
    on such work is a **stale decision** — re-estimate before honoring
    it, the same reclassification the credit machinery applies to
    unreused credit. Apply the test by spirit, not letter: a deferral
    rarely *quotes* the price it was made at, so a delegable item
    whose deferral states **no rationale at all** defaults to suspect
    rather than passing — silence about the price is not evidence the
    price was ever agent-era.
-   **Judgment-gated work** — anything bottlenecked on taste, product
    judgment, or an uncommitted human interface. Agents do not
    compress this; the interface is still the constraint. Mis-pricing
    it *down* because "agents are fast now" is the symmetric failure.

**When execution collapses, the bottleneck moves to decision latency.**
Once the delegable work of a cycle runs in about an hour, the critical
path is the human accept/steer loop, not the tasks. Sequence the
*decisions* — which calls must be made, in what order, by whom — not
the tasks; a plan whose milestones are task completions hides where it
will actually stall.

------------------------------------------------------------------------

## Easy Wins --- the fast lane

Trivial, fast bets must not compete with difficult decisions — not
for cut slots, not for the reader's attention, not for refinement
effort. So they don't share a register, and they route **first**:
drain the lane before arguing the bets, so nothing trivial is left
on the table to masquerade as strategy. A proposal that passes **all
three gates** goes to its own **Easy Wins** list (item code **E**),
beside the Strategic Bets table, never in it:

-   **Fast** — about a day of agent-assisted work or less, priced at
    agent-era cost (Estimation Discipline, above), never at the
    pre-agent price it was once deferred at.
-   **Easy** — delegable and well-specified, reversible (a two-way
    door), no judgment gate or uncommitted human interface on the
    path.
-   **Feeds the delivery machine right away** — it maps to a standing
    catalog item in *Improve the Delivery Machine* (harness
    engineering, CI/CD, coverage, static gates, dependency hygiene…),
    so its credit auto-passes the reuse test: every future cycle
    flows through what it improves.

Disciplines the lane runs on:

-   **Out of the cut, out of the argument.** Easy wins never occupy a
    "top 3 this quarter" slot, and the cut's argument never cites
    them — they run *alongside* the strategy, not instead of it. The
    exemption is one-way: a difficult bet cannot be smuggled into the
    lane to dodge the cut or refinement; the gates are the boundary.
-   **One line each, not a Decision Template.** Code, the catalog
    item it maps to, the expected agent-day. The reversibility × cost
    scaling already licenses this depth. The inventory check is not
    waived: an easy win that contradicts a strategy-in-force must
    name it like any bet.
-   **The ejection rule.** An entry that fails any gate in flight —
    blows its day, turns out judgment-gated, turns irreversible — is
    ejected to the Strategic Bets table (below) or the Debt Ledger
    with what resisted named: the overrun is the finding (see
    *Improve the Delivery Machine*).
-   **Batch, don't trickle.** The lane obeys WIP discipline like
    everything else: run it as a batch — one agent-fanned sweep, a
    fixed slice of a cycle — not as a standing distraction from the
    top bets.
-   **Loop 2 sweeps the lane.** Which entries shipped, which blew
    their day, which catalog items are still missing.

Feeders: the *Improve the Delivery Machine* standing catalog is the
canonical source; on repos, a harness-engineering audit's "easy
wins" bucket routes here verbatim.

------------------------------------------------------------------------

## Strategic Bets

Every proposal should be classified as:

-   Build
-   Buy
-   Wait
-   Kill

**Bets on capabilities the market also supplies name their evolution
bucket.** A Build/Buy/Wait/Kill call about such a capability carries
its position and predicted drift on the evolution axis (Refinement
Toolkit, in [`EXPERIMENTS.md`](EXPERIMENTS.md)): Build-on-commodity and Buy-at-genesis are the two
red-flag placements a bet must argue past, and predicted
commoditization is the standing argument for Wait.

**Top bets are refined before they are committed.** Run the Strategy
Refinement loop ([`EXPERIMENTS.md`](EXPERIMENTS.md)) on each — or record the stance-based waiver.
An untested prescriptive bet mandated into rollout is the profile of
essentially every failing strategy.

**Bets are the owner's to set.** When the report leaves a judgment
call open (a role choice, an unresolved objective), score the bets
against a **named** assumed answer ("scored against Role A, since
that is where the evidence points") and present them as a starting
position to be re-scored once the owner decides. A bet table that is
silently absolute over an open judgment call hides its biggest
assumption.

**The empty-inventory default.** When the Observed Strategy Inventory
comes back with no deliberate strategy — only accidental practice —
don't open with product or architecture bets. Open with the three
universal velocity drivers; they pay for themselves within a few
cycles regardless of which product bets later prove right, because
they improve the machine every future cycle runs through:

1.  **Harness engineering** — the control surface of agent-executed
    delivery; shortest payback in the machine catalog (see *Improve
    the Delivery Machine*).
2.  **Continuous improvement as standing practice** — institute
    Loop 2 (kaizen), so every cycle ends with the machine improved,
    not just the product shipped.
3.  **WIP reduction** — cap concurrent initiatives so finishing
    outpaces starting (Little's Law: cycle time = WIP / throughput;
    the kanban move). It is also the rule for the strategy work
    itself: develop one or two strategies at a time.

The default is not an exemption from risk-anchoring: the observed
absence of deliberate strategy *is* the diagnosis — probability-1.0
drag on every future cycle — and these three are the tactics selected
for exactly that finding. Each still gets a Decision Template,
controllable success criteria, and a falsifier.

### Improve the Delivery Machine (standing easy wins)

The one tactic class that auto-passes the credit-confirmed-by-reuse
test: every future cycle flows through the machine, so reuse is
guaranteed. Agentic AI has collapsed their cost — standard migrations
that once justified a quarter of hesitation are now about a day of
agent-assisted work. Two rules follow:

-   **Re-price deferred machine improvements at agent-era cost.** Any
    "we should someday" deferred at pre-agent prices is a stale
    decision; the Debt Ledger lists it at today's cost.
-   **The overrun is the finding.** A standard upgrade that exceeds
    ~a day of agent-assisted work is diagnostic — the machine is
    resisting improvement, and *why* belongs in the Debt Ledger.
-   **Route the wins to the fast lane.** A catalog gap that passes the
    fast/easy/feeds-the-machine gate goes to Phase 4's **Easy Wins**
    register, not the Strategic Bets table — so it ships without
    competing with the difficult decisions.

**The harness is first among the easy wins.** In agent-executed
delivery the agent harness — context routing (AGENTS.md/CLAUDE.md),
one-command setup and dev loop, committed permissions, purpose-built
feedback tooling — is the machine's control surface: every
agent-executed task in every future cycle flows through it, **and the
agent that would build every other catalog item below is itself
governed by it**, so harness investment raises the return on all
other machine improvements. That double compounding gives it the
shortest payback in the catalog — typically a few cycles. Audit
consequence: an existing-system audit always assesses the harness
explicitly, and a missing harness sits at the top of the Debt Ledger,
priced at agent-era cost.

**Audit the harness with its own discipline.** When the audited
system is a repository, run the harness assessment as a
harness-engineering audit against Lopopolo's twelve theses —
compressed: hold the worker constant per adoption cycle; surface the
private process-data iceberg; give one agent the whole job; route
context just-in-time (terse root map, nested guides, task-sized
working set); make tools legible and operable; make the repository
teach the agent; maximize autonomy inside explicit authority; prove
outcomes at the user's boundary, not just green unit tests; promote
recurring feedback to its earliest durable owner; preserve coherence
and own lifetime risk; run settled maintenance as repository-owned
loops; optimize per unit of scarce human attention.
([HARNESS-ENGINEERING.md](HARNESS-ENGINEERING.md) is the playbook in
full: the theses at length, the survey inventory, the three buckets,
the easy wins in leverage order, the ARCHITECTURE.md discipline and the
bucket→register routing below.) The audit's three-bucket report routes into this
framework's registers, not into a parallel one: **already works** →
Credit Ledger entries confirmed by use, and ratified/shadow rows for
the Observed Strategy Inventory; **easy wins** → the Phase 4 Easy
Wins lane, verbatim; **requires effort** → Strategic Bets or the Debt
Ledger, priced at agent-era cost.

Standing catalog (sweep it during any audit; a missing item is drag —
but the entries name *capabilities*, not artefacts: apply the
absence-claim rule from [`EVIDENCE.md`](EVIDENCE.md) before booking a gap,
because the usual artefact missing from the canonical place is not the
capability missing):

-   Pipeline: CI on every push, one-command deploy, deploy previews,
    rollback
-   Verification: test suite to a meaningful coverage bar (~80%+),
    flaky-test quarantine, fast feedback (parallelization, caching)
-   Static gates: linters + formatters, type checking, security
    scanners, schema/API contract checks
-   Dependency hygiene: automated update PRs (Dependabot/Renovate),
    audit tooling, EOL tracking
-   Agent harness: just-in-time context routing (a terse root map —
    AGENTS.md/CLAUDE.md — with nested guides and skills/runbooks),
    legible tools, reproducible one-command setup, seed data, an
    agent-runnable dev loop, a committed permission allowlist
    (autonomy inside explicit authority), proof at the user's
    boundary (harness engineering)
-   Observability: error tracking, structured logs, health checks,
    alerting
-   Release safety: feature-flag infrastructure, reversible
    migrations, tested backups/restore
-   Knowledge: ADRs, runbooks, onboarding guide, ARCHITECTURE.md
-   Collaboration: PR templates, CODEOWNERS, pre-commit hooks

------------------------------------------------------------------------

# Phase 6 --- Execute

Verify

-   Ownership exists
-   Roadmap exists
-   Milestones exist
-   Rollback exists
-   Fallback exists
-   Communication exists
-   Every policy has an address (see *Policy Addressing*, Phase 5)

The objective is to create autonomous teams, not dependencies.

**The ownership checklist assumes paid capacity.** In volunteer
delivery modes (open source above all) nobody can be given a deadline
they are not paid to meet, and unowned, undated work is the *normal*
condition — diagnosing it as a governance failure misreads the mode.
The useful split: a **policy statement costs nothing and can be
committed to** (naming the release that removes a deprecated component
assigns no labour — Rails and Ruby publish deprecation timelines this
way), whereas **capacity cannot be volunteered into existence** (an
unowned checklist does not port 27 admin screens). Prescribe policy
commitments freely; report capacity gaps as funding findings — the
canonical shape is *an unfunded initiative sitting next to an unspent
budget* — never as "assign an owner and a date."

------------------------------------------------------------------------

# Phase 7 --- Validate

Two loops run here. The first validates the initiative; the second
improves the machine that produced it. Most retrospectives run only
the first loop — that is single-loop learning, and it leaves the next
cycle exactly as expensive as this one.

------------------------------------------------------------------------

## Loop 1 --- Validate the initiative

Review

-   Were assumptions correct?
-   Were risks reduced?
-   Did the metrics improve?
-   What surprised us?
-   What should change next?

Capture lessons learned.

------------------------------------------------------------------------

## Loop 2 --- Improve the machine (kaizen / hansei)

Continuous improvement applied to the delivery system itself, not the
work passing through it. Every cycle must answer:

-   What friction did this cycle remove from the delivery system —
    work ordering, ownership, interfaces, tooling, process?
-   Which claimed engineering credit was **actually reused**, and which
    turned out to be an expensive experiment? Reclassify honestly —
    credit is confirmed only by reuse — and move the Credit Ledger:
    projected → confirmed or written off; nothing stays projected past
    its review date.
-   Which Debt Ledger entries were retired, and which were newly
    incurred (knowingly or not)?
-   Which standing easy wins (see *Improve the Delivery Machine*
    tactics) are still missing, and which Easy Wins register entries
    (E…) actually shipped — and where one was attempted and blew its
    day, what resisted?
-   Which corrections recurred this cycle — and was each promoted to
    its earliest durable owner (prompt → doc/skill → reviewer →
    type/API → lint/CI gate → architecture) rather than left in a
    reviewer's habits or one person's memory? A lesson that stays in
    a chat transcript is paid for again next cycle; the harness is
    what makes organizational judgment cumulative.
-   Sweep the addresses both ways: which accepted policies still have
    no execution address (acceptance theater) — and which harness
    rules (AGENTS.md, lint configs, CI gates) does no accepted policy
    stand behind (**shadow policy**: unratified rules that agents
    enforce at scale, with more operational force than the ratified
    strategy itself)?
-   Sweep the Policy register (PL…): which policies were actually
    invoked this cycle — a policy never invoked is reclassified like
    unreused credit; did last cycle's accepted rows surface in this
    cycle's Observed Strategy Inventory as ratified rows that
    demonstrably govern; and is the *combined* burden of the pooled
    mechanisms still bearable for users and providers?
-   What becomes cheaper in the next cycle, specifically — and why?

A cycle that shipped the product but left the machine unchanged paid
full price for its learning.
