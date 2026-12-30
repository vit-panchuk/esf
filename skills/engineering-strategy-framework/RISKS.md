> Part of the [Engineering Strategy Framework](SKILL.md) contract: finding, ranking and answering risks.
> Open it before you name or rank a risk. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

## Risk Assessment

Identify:

-   Business risks
-   Product risks
-   Technical risks
-   Delivery risks
-   Organizational risks

Rank them by:

-   Impact --- how bad if it happens
-   Probability --- how likely it is
-   Detectability --- how likely you'd catch it *before* it bites. Low
    detectability raises priority: a silent, latent failure is more
    dangerous than a loud one of equal impact, because nothing warns you.
-   Cost of failure --- blast radius and cost to recover

Write each register row in the reader's language: *what happens · how
likely · would you notice before it bites · cost to recover* — plus a
per-risk falsifier (see the Worked Example row). When a revision moves
an entry, flag the movement on the row itself ("downgraded — see
Decision Log") instead of narrating the correction in the body.

------------------------------------------------------------------------

# Worked Example --- Risk Register Row

The difference between a strategy and a summary lives at the row level.

**Good** (anchored, tagged, consequence named, falsifiable):

> **Forked `activerecord-multi-tenant` pinned to `branch: master`**
> `[observed]` — tenant isolation depends on a self-maintained fork and
> no test asserts it. *Impact:* cross-tenant data leak. *Cost of
> failure:* critical/regulatory. *Falsifier:* an isolation suite passing
> against the pinned revision.

**Bad** (vague, unanchored, no consequence, unfalsifiable):

> "The dependency situation could be cleaner; we should modernize when
> possible."

The good row states a fact, a consequence, and a thing that would change
your mind. The bad one could be pasted into any report about any system —
which is how you know it says nothing.

------------------------------------------------------------------------

## Architecture Tactics

Never recommend patterns directly.

Start from the risk, then select tactics.

### Reduce Vendor Lock-in

-   Adapter pattern
-   Ports & Adapters
-   Stable internal interfaces
-   Data ownership

### Improve Reliability

-   Idempotency
-   Retry
-   Checkpointing
-   Circuit breaker
-   At-least-once processing
-   Dead-letter queues

### Improve Evolvability

-   Policy engines
-   Plugin architecture
-   Provider-agnostic abstractions
-   Event contracts

### Reduce Delivery Risk

-   MVP slices
-   Feature flags
-   Parallel implementation
-   Incremental migration
-   Strangler pattern

### Reduce Operational Risk

-   Observability first
-   Health checks
-   Rollback strategy
-   Operational runbooks

### Reduce Product Risk

-   Small experiments
-   Workflow before autonomy
-   Human-in-the-loop
-   Measure before scaling
