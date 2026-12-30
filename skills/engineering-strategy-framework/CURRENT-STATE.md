> Part of the [Engineering Strategy Framework](SKILL.md) contract: understanding and diagnosing what exists today.
> Open it before you describe how a team, system or business works now. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

# Phase 0 --- Understand

## Business

Questions

-   What is the real business objective?
-   What metrics define success?
-   What happens if this initiative fails?
-   What is the investment horizon?
-   What budget and timeline exist?
-   Who are the stakeholders and decision makers?

Deliverables

-   Business goals
-   Success metrics
-   Constraints
-   Timeline
-   Budget
-   Stakeholders

------------------------------------------------------------------------

## Product Context

Questions

-   Product stage (Idea / MVP / PMF / Growth / Enterprise)?
-   Existing capabilities?
-   Previous attempts?
-   Why now?

Deliverables

-   Product maturity assessment
-   Existing capabilities
-   Known limitations

------------------------------------------------------------------------

## Constraints

-   Technology
-   Cloud
-   Compliance
-   Security
-   Contracts
-   Team
-   Budget
-   Time

------------------------------------------------------------------------

## Organization & Interfaces

Map every cross-team / cross-org interface on the critical path — code
review, QA, design, environments/permissions, strategic decisions,
external vendors — and mark for each whether a **committed turnaround**
exists (SLA, scheduled slot, named owner with a date). Interfaces
without committed turnaround are low-detectability risk generators:
nothing about daily work surfaces their slippage until a milestone
misses. When several risks trace back to uncommitted interfaces, that —
not the individual symptoms — is usually the root cause, and the fix is
converting assumptions into scheduled commitments (asks that travel with
concrete artifacts convert better than abstract requests).

Deliverables

-   Interface map with turnaround status
-   Owner per interface on both sides

------------------------------------------------------------------------

## Mandate & Enforcement

Ask at the start of the engagement — this is `[user]` territory, and
discovering it at rollout is the expensive end. Mandate is not a role
property: "Mandates only matter if there are consequences" (Larson;
verified quotes in [LINEAGE.md](LINEAGE.md)) — a mandate its owner is unwilling to
enforce, or that peer leaders won't back, is not a mandate.

Questions

-   Who will own this strategy's policies (the Accepted-by human)?
-   What can they actually mandate — and are they *willing* to enforce
    consequences for non-compliance?
-   Do their peers support enforcement, or would a contested policy
    die in escalation?
-   Is strategy work on this problem already underway elsewhere in the
    organization? If yes, the engagement's job changes from authoring
    to contributing — name the existing effort and join it rather
    than generating competing work.

Deliverables

-   Mandate facts, tagged `[user]` — they set the **enforcement
    ceiling** Phase 5's policies must respect (a prescriptive policy
    above the ceiling fails the enforced criterion by definition).
-   Existing-strategy-work check (join, don't compete).

Low mandate changes tactics, never feasibility: strategy works from
anywhere in the organization — naming the strategy already in force
(the Observed Strategy Inventory) requires no authorization at all,
and every authoritative mechanism has a low-authority sibling
(Phase 5). What mandate and access do **not** do is improve the
diagnosis — they create the appearance of progress, which is why
mandated strategies can fail spectacularly and endure long despite
failing.

------------------------------------------------------------------------

# Phase 2 --- Diagnose

Where exploration is evaluation-free, diagnosis is all about
evaluation — and it is the foundation: "It's very challenging to fail
with a proper diagnosis, and almost impossible to succeed without one"
(Larson; verified quotes in [LINEAGE.md](LINEAGE.md)). The evidence gate and claim
tags already build the "web of interconnected observations, facts, and
data" that makes a diagnosis hard to argue against; the rules below
are the disciplines the gate alone doesn't give you.

-   **Record priors on their own sheet.** Before the sweep, write the
    current best understanding — the author's and the stakeholders' —
    as an explicit, tagged priors block, and set it aside; the
    diagnosis is then synthesized from labeled sources with the prior
    as just one input. This is also what makes Phase 1's mind-change
    test checkable: a recorded prior to diff against, not vibes.
-   **Mine the disagreeing perspective — represented, not agreed.**
    Deliberately collect the perspective most likely to disagree with
    the early thinking (in stakeholder engagements, ask the user for
    it by name). The bar: its holder would agree you captured their
    view, even while rejecting your conclusion. And where you believe
    a perspective is overstated, include the data a reader needs to
    reach that conclusion themselves — to an impartial reader, data
    speaks louder than the verdict.
-   **Directionally correct first, precise where it pays.** The first
    pass covers the whole territory directionally; spend precision
    only where a bet depends on it. Perfecting details early is an
    anchoring mechanism, not rigor.
-   **Politics without omission.** Reframe politically loaded findings
    so blame lands on mechanisms and situations rather than narrowly
    on people — widen the frame until the statement is palatable — but
    never omit them: an omitted diagnosis line makes the strategy
    impossible to evaluate, copy, or recreate.
-   **Blockers are diagnosis rows, not stop signs.** An identified
    blocker doesn't halt the strategy; it enters the diagnosis and
    clarifies which approaches can actually succeed.
-   **Self-implication.** On repeat engagements and living reports,
    name the portion of today's problem rooted in the author's own
    earlier recommendations — changing your mind with new data is the
    discipline working, not a defect.

------------------------------------------------------------------------

## Observed Strategy Inventory

Before proposing strategy, document the strategy already in force.
There is always one — "there's always an engineering strategy, even
if there's nothing written down" (Larson) — and if you can't see it,
ask where it lives: in the code patterns, the harness rules, the CI
gates, the decisions nobody re-litigates. Documenting it is Larson's
"strategy archaeology," and it requires no mandate — you are only
describing what already happens. A proposal that contradicts an
unnamed strategy-in-force will be resisted by mechanisms nobody in
the room can point to; surfacing the incumbent is what makes the
resistance addressable.

One row per strategy-in-force:

-   **Statement** — the policy as if it had been written down (one
    sentence).
-   **Evidence** — where it demonstrably governs decisions (code
    patterns, docs, harness rules, CI config), tagged like any claim.
    Governing evidence is the entry bar: an aspiration nobody follows
    is not a strategy-in-force.
-   **State** — **ratified** (written in a governing doc, with an
    owner) / **shadow** (machine- or harness-enforced with no
    ratified policy behind it — Loop 2's shadow policy, caught at
    audit time) / **unwritten** (observable only in practice).
-   **Altitude** — company / org / team (ordinal buckets). Lower
    altitude is cheaper: rollout and maintenance stay local instead
    of riding lossy org-wide communication.
-   **Stance** — permissive ↔ prescriptive: how much latitude it
    leaves, and what the escape hatch is (who may override, at what
    escalation). Permissive is cheaper — little-to-no enforcement.
-   **Working?** — one honest phrase.

The classification does diagnostic work:

-   A **prescriptive** row must name its enforcement address
    (Phase 5's ladder). Prescriptive with no address is acceptance
    theater — a finding, not a strategy.
-   **Shadow** rows feed the Loop 2 sweep; load-bearing **unwritten**
    rows are knowledge debt (→ Debt Ledger).
-   **Stance mismatch is where drag accumulates**: a rule prescriptive
    on paper but permissive in practice marks the exact spot to dig
    for Debt Ledger entries.
-   High-altitude + prescriptive is the most expensive quadrant. When
    strategy isn't sticking, move along the axes — reduce altitude or
    increase permissiveness (Larson's fix for stalled adoption, and
    his formula for affording more strategy).
-   A **prescriptive** row that was mandated into force without ever
    passing a testing slice carries the profile of essentially every
    failing strategy — run Phase 4's audit check (impact numbers
    moving, or a debugging mechanism shipping code; neither means
    untested). Mandate is what lets testing be skipped: low-mandate
    teams refine because they must prove the approach to win
    alignment.
-   Every new bet checks against the inventory: if it contradicts a
    strategy-in-force, it must name it and say whether it amends or
    replaces it — silent contradiction is how re-litigation wars
    start.

------------------------------------------------------------------------

## Debt Ledger

Risks and debts are different entities — do not put them in one list.
A risk is something that *might* happen; a debt is a recurring drag
that is *already* costing something every cycle: probability 1.0,
usually low detectability (nobody's dashboard shows it). Classify each
Phase 2 finding as **event risk** (→ Risk Register) or **recurring
drag** (→ Debt Ledger).

Ledger the drag by type:

-   **Strategic debt** — wrong bets, mis-sequencing, premature
    irreversible commitments still constraining today's options.
-   **Organizational debt** — ownership gaps, uncommitted interfaces,
    communication bottlenecks.
-   **Knowledge debt** — undocumented decisions, unvalidated
    assumptions, learning never made reusable.
-   **Technical debt** — code and architecture compromises.

Rank entries by **cost per cycle × number of future cycles that will
pay it** — a small drag on a hot path outranks a large one on a dying
system. The ledger prunes like the Risk Register: name the vital few,
say why the rest wait.

------------------------------------------------------------------------

## Credit Ledger

The Debt Ledger is liabilities-only. Pair it with the assets side:
what has already been built that pays forward every cycle, and what
current bets claim they will add. This is an **aggregation view of the
existing credit machinery** (the Decision Template's "Credit produced"
field, Principle 14, Loop 2's reuse test) — one balance sheet, not a
second tracking system: every entry is some bet's credit claim or an
observed asset, never a free-floating aspiration.

Every entry carries a **realization state**:

-   **Confirmed** — reuse has actually happened (Loop 2's test). Name
    the reuse that confirmed it.
-   **Projected** — a bet's expected payoff, unconfirmed. Name the
    first expected beneficiary and a review date.
-   **Written off** — unreused by its review date: delete it, or
    re-book it as debt if it now generates recurring drag
    (maintenance, cognitive load); a sunk cost with no recurring cost
    is simply deleted.

Rank by the Debt Ledger's formula mirrored: **payoff per cycle ×
number of future cycles that will reuse it**. Report the realization
rate (confirmed / all ever booked) — a ledger that only accumulates
projected entries is a wishlist: the "expensive experiment booked as
credit" trap wearing a balance-sheet format. The ledger is honest only
if Loop 2 actually moves entries every cycle.

Review dates are only real if something reopens them. Between
engagements the Loop 2 agenda lives in the report's **Watchlist**:
roll every projected entry's review date up as a dated Watchlist item
with a named owner, so the earliest date is visible on one page — a
review date nobody is scheduled to see is no review date.

------------------------------------------------------------------------

# Worked Example --- Observed-Strategy Inventory Rows

From the public Solidus audit
([examples/oss-audit-solidus.md](examples/oss-audit-solidus.md) — the
full seven-row table is its §10, "The Strategy Already in Force"); all
public material:

> **Never break existing stores; deprecate before removing, backport
> fixes to old lines** — ratified · company · prescriptive. Evidence
> `[observed]`: `SOLIDUS_RAISE_DEPRECATIONS: true` in CI, backport
> automation across five maintenance lines, the meta-gem still
> shipping legacy gems; the founding fork rationale was explicitly
> "stability, ease of upgrade and backwards-compatibility" `[web]`.
> Working: holding — at a cost nobody has priced.

> **Ship successors as parallel opt-in gems; the incumbent stays
> until someone says otherwise** — unwritten · company · prescriptive
> in practice. Evidence `[observed]`: three simultaneous parallel
> pairs, meta-gem composition. Working: per release yes, across
> releases failing — no migration has an exit criterion.

> **Quality is enforced deterministically; style is not litigated** —
> shadow · team · prescriptive. Evidence `[observed]`: the standardrb
> migration, three lint jobs, Codecov — with no policy document
> behind any of it. Working: yes — the best-functioning strategy in
> the project.

What the rows caught:

-   The **unwritten** row is the load-bearing strategy — it governs
    every major feature decision and is stated nowhere: knowledge
    debt, one paragraph of ratification away from closed, and writing
    that paragraph forces the question the project keeps avoiding
    (what are a migration's exit criteria?).
-   **Rows price each other.** The ratified never-break row is what
    makes the unwritten parallel-successor row expensive: nothing may
    be removed, and nothing forces a successor to be adopted. Reading
    rows in isolation misses the interaction that generates the drag.
-   The **shadow** row is the machine governing contributors with
    more operational force than the governance document has — benign
    here (style), but the exact pattern the Loop 2 sweep exists to
    catch.
-   A fourth row in the full table is **ratified and factually
    false** — the governance file names a company as main code
    contributor and the git log refutes it. Ratified is a provenance
    state, not a truth state: verify a ratified statement like any
    other claim.
