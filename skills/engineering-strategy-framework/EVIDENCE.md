> Part of the [Engineering Strategy Framework](SKILL.md) contract: what counts as evidence, and how claims go wrong.
> Open it before you make claims about a system you can inspect. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

# Evidence

**Documentation cuts two ways: as-is vs to-be.** A document describing
the *current* state (reference docs, a README of what exists, generated
API docs) counts as weak observation — tag it `[observed/doc]`, and
re-verify in the system when the claim is load-bearing, since docs
drift. A document describing *intent* (ADRs, refactor plans, roadmaps,
anything marked "Proposed" or written in future tense) is `[assumed]`
about behavior until proven by other sources — reading a plan is not
observing the system. Classify each doc before citing it, and treat the
delta between stated plan and implemented behavior as a finding in its
own right: planned capabilities are routinely half-built, stubbed, or
quietly deferred.

**Verify cheap load-bearing negatives.** A negative claim that anchors a
finding ("zero published", "no tests", "never shipped") must not ride a
`[user]` or `[assumed]` tag through the whole sweep when one search or
one command would make it `[observed]` or `[web]`. Spend the check —
negatives are exactly the claims a stakeholder states from memory and
nobody re-verifies.

**Absence claims need a second location.** Before reporting a capability
absent, check at least one non-canonical location, and ask what the
capability is *for* rather than whether its usual artefact is present.
Security policies live in org-level repos; CI that boots the generated
app substitutes for an "installer test"; specs live inside app
templates; a catch-all CODEOWNERS is the correct design for a project
with no sub-teams. A checklist of artefact names read as a presence
test is how an audit reports strong capabilities as gaps.

**Quote the primary exchange.** When a load-bearing claim
characterizes a conversation — a PR thread, a mailing-list argument, a
meeting record — quote the actual exchange verbatim with dates rather
than summarizing its metadata. Metadata misleads: "open for a year"
reads as neglect until the thread shows the work was adopted by a new
contributor three weeks ago.

**A zero-`[user]` report is biased low — say so.** Artefact-only
evidence systematically undercounts the subject's capabilities: the
things people keep in non-canonical places, the context behind
apparent gaps, the work that never left chat. (Field data: in one
stakeholder-free audit, all ten corrections under adversarial review
moved the same direction — every one made the subject look better.)
When `[user]` is 0%, listing it in Missing Information is not enough:
the report must state that its findings are biased low and name the
specific conclusions a single stakeholder conversation would most
likely overturn. `[web/community]` material is the closest available
substitute evidence — weight it accordingly.

**When a stakeholder disputes an `[observed]` claim, widen the search —
don't defend or fold.** Treat the dispute as a signal your verification
was too narrow. Escalate scope: dynamic/indirect access patterns,
type-level reasoning (what *can't* be called), in-flight PRs and
branches, published-package consumers, other repos in the org. Then
report the outcome either way — a claim that survives escalation usually
gains crucial nuance (e.g. "works in-process, not across restarts"), and
a claim that dies gets corrected with the same rigor that produced it.
Name the residual limits of the widened search.

------------------------------------------------------------------------

## Assumptions

Document:

-   What assumptions are we making?
-   Which assumptions are critical?
-   Which assumptions are unvalidated?
-   What evidence exists?
