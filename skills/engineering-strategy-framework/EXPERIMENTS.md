> Part of the [Engineering Strategy Framework](SKILL.md) contract: testing a bet before committing, and judging whether it worked (part of Phase 4).
> Open it before you propose a test, a pilot or a success measure. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

## Experiment Design

For every major uncertainty define:

-   Smallest useful experiment
-   Success criteria
-   Failure criteria
-   Expected learning

------------------------------------------------------------------------

## Strategy Refinement --- test the strategy, not only the product

Experiment Design targets *product and technical* uncertainty;
refinement targets the **strategy itself** — validating that its
mechanics work before the organization pays for a full rollout. Most
strategies fail waterfall-style: the approach is finalized before
reality has taught anything, and "essentially all failing strategies
skip the testing phase to move directly into implementation"
(Larson; verified quotes in [LINEAGE.md](LINEAGE.md)). The skip has a mechanism
worth naming: low-mandate teams refine naturally — they must prove
the approach to win alignment — while mandate-holders can skip
straight to rollout, so **the authority to mandate adoption is
exactly what removes the natural forcing function to test**. An
untested, mandated, prescriptive strategy is the highest-prior
failure profile in the field.

The testing loop, per top bet, before commitment:

-   **Narrowest, deepest slice.** Iterate on applying the strategy to
    one deep slice until the mechanics demonstrably work — one release
    through the new process, one module typed, one team migrated (one
    simple component *and* one gnarly one, when tooling and
    integration complexity are separate unknowns). Broad-but-shallow
    pilots test adoption optics, not mechanics.
-   **Impact metrics, not adoption metrics.** Measure the change the
    strategy exists to cause — customer impact reduced, requests
    served by the new service as a share of all requests — never
    commitment spreadsheets or team sign-ups. Adoption is downstream
    of mechanics that work.
-   **Friction-first attribution (refuted vs resisted).** When the
    slice stalls, attribute to excess friction and poor ergonomics
    before attributing to resistance — assume the tooling is too
    complex, not that people resist change. Under this default, an
    adoption failure during testing is a falsifier firing against the
    strategy's details, not an execution problem to manage. Blame
    resistance only after the ergonomics are fixed and the numbers
    still refuse to move.
-   **Keep pressure off the test.** Premature rollout pressure
    prevents evaluating the strategy: it makes reports fake success
    (pressure from above) or gets the strategy repealed (pressure
    from below) — either way the falsifier can no longer fire. Forced
    to commit early? Say you're committed and refine anyway: declared
    commitment does not end refinement, and all decisions reopen with
    proper evidence.
-   **Learning-rate gate.** A testing cycle that neither taught
    something informing the next cycle nor changed the testing
    approach is a warning — under-resourced, over-ambitious, or
    converging too slowly to hold attention (Larson's weekly bar,
    re-read here at delivery-cycle cadence).
-   **Exit honestly.** Refine until conviction that the details work
    in practice — or that the strategy needs a new direction. Ending
    an initiative early with a few funded narrow bets is refinement
    succeeding, not failing: having a problem never guaranteed an
    elegant solution existed.

**Stance sets the testing bar** (same axes as the Observed Strategy
Inventory): permissive + cheap → skip formal testing — the permissive
rollout *is* the test of a future, stricter version of the same
policy. Prescriptive, expensive, or irreversible → the loop above is
mandatory before commitment. Genuinely untestable (signal arrives in
years — regional hiring shifts) → say so in Assumptions and the
Watchlist instead of pretending. The null hypothesis is always "this
strategy can be tested"; never work hard to convince yourself it
can't.

**Audit check — did the strategy-in-force ever pass testing?** Two
signs separate tested from untested when a strategy is stalling:
(1) numbers showing the strategy drives its intended impact — the
actual thing, not proxies; and (2) where the numbers aren't moving, a
debugging mechanism that ships working code against the blockers.
Neither present → the strategy skipped testing ("pressure without a
plan" is the loud variant: sounds right, no concrete details). The
recovery is never more pressure: write a new strategy and run the
testing phase this time, pausing the stuck one explicitly — or
implicitly (a month of provisioning improvements buys the room) when
an official pause costs too much face. Date-check skeptic testimony
before acting on it: skeptics are almost always right, but often
about a version of the problem that no longer exists. And read
endurance as a signal, not as health: mandate and access create the
appearance of progress without improving the diagnosis, so a
strategy-in-force that is failing yet enduring carries the mandate
signature — date how long it has endured past its evidence and treat
that as a diagnosis row.

------------------------------------------------------------------------

## Refinement Toolkit --- ordinal instruments

Pick the instrument by what you are unsure about; they compose:

-   Unsure the **details work in practice** (shape known) → the
    testing loop above.
-   Unsure **where the leverage is** in a system you broadly
    understand → a systems model.
-   Unsure how the **surrounding ecosystem shifts** under the
    strategy's feet → the evolution axis.

**Systems model — stocks and flows, sketch grade.** Name the stocks
(where things accumulate) and the flows between them, then reason
about which flows a proposed change moves, and in which direction.
This is the instrument for locating where a Debt Ledger drag actually
accumulates, and for stakeholder disagreements rooted in unstated
intuitions: sketch the disputants' implicit models and the
disagreement usually localizes to one flow — debatable, often
checkable, instead of vibes. Numeric simulation is permitted but must
earn its place, and **a model's output inherits the weakest
provenance tag among its inputs** — a simulation built on assumed
rates is an `[assumed]` claim wearing charts, and belongs in Missing
Information like any other assumed claim. Model discipline: when the
model and reality conflict, reality is always right; every model
omits something, so name what this model does **not** evaluate — a
model's scope is its author's frame, and the omitted question is
often "is this initiative a good idea at all"; document insights
first — a model is an input to the strategy, never its sole backer.

**Evolution axis — the ordinal Wardley import.** For each
load-bearing capability the strategy stands on, place it in one of
four buckets — **genesis → custom → product → commodity** — and
predict its drift over the strategy's horizon, tagged like any claim
(`[web]` for evidenced industry movement, `[inferred]` for
extrapolation). The static-ecosystem assumption is a named failure
mode: any strategy meant to outlive a year or two is built on an
evolving foundation, however stable it looks today. Wiring into the
bets: **Build on a commodity** and **Buy at genesis** are red flags a
bet must argue past; predicted rightward drift argues Wait/Buy over
Build (the market is about to do the work); a bet that needs a
capability to stay custom while the industry commoditizes it is a
Kill candidate. The full Wardley map (visibility y-axis, value
chains) stays optional: draw it only when placements can anchor to
tagged claims, and serialize it as text — the OnlineWardleyMaps DSL —
consistent with this framework's text-first artifacts. Wardley's
doctrine and gameplay are not imported (Larson excludes them too:
business-strategy specialized).

------------------------------------------------------------------------

## Success Criteria --- controllable vs. luck-influenced

Define how you will *know* the bet worked --- but never gate success on
outcomes you do not control. Split every success definition into three:

-   **Controllable criteria (the real pass/fail).** What the owner can do
    regardless of luck, deal flow, or market --- a capability stood up, an
    artifact shipped, a process adopted. Judge the bet on these. Design
    them to be the *institutionalising* moves, so "success" means durable
    capability built, not a lucky outcome.
-   **Luck-influenced signals (upside, not gates).** Outcomes that partly
    depend on exogenous factors --- a deal closed, inbound arrived, a
    metric moved. Report them; do not pass/fail on them. Gating on luck
    kills good bets in a quiet quarter and declares false success in a
    lucky one.
-   **Falsifier (reverses the bet).** The evidence that, *once the
    controllable criteria are done*, proves the thesis wrong. Only fair
    after the controllable work is complete --- a null result before that
    is "didn't execute," not "doesn't work."

**Match the instrument to the claim's layer.** An instrument
validates only the layer it observes. When a claim's advantage lives
at one layer and the instrument observes another — judging an
artifact's surface when the claim is about its internals, scoring a
one-off run when the claim is about operating it over time — the
result is noise wearing a verdict: a tie that measures nothing, a
pass that proves nothing. Before trusting any comparison, name the
layer each claim lives on and confirm the instrument observes that
layer; where it can't, demonstrate the layer directly.

**A falsifier must be able to fire under the report's own predictions.**
Check each falsifier against the conditions the report itself forecasts:
a passive falsifier ("wait for inbound and see") that cannot trigger at
the signal level the same report predicts makes the decision
unfalsifiable for its entire horizon — a null result was guaranteed
before the bet started. Repair pattern: an **active comparison arm**
(generate the signal instead of waiting for it), **proxy instruments**
(cheaper leading indicators), a **minimum-signal precondition** (below
which the review returns "insufficient data", not "thesis holds"), and
**auto-reopen — not auto-stand — at the review date**.
