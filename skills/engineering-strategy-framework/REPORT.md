> Part of the [Engineering Strategy Framework](SKILL.md) contract: producing and maintaining the full report.
> Open it when the deliverable is a report. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

# AI Agent Workflow

An AI implementation should follow this sequence (see the Operating
Contract for the rules that govern it). Run the `esf` preflight before
step 1 — see *Tooling* — and bracket every session with the
WIP Graph protocols: open by loading the frontier (resume protocol),
close with the end-of-increment gate, and route mid-session
corrections through the graph (a `DISPUTES` edge scoping the
re-verification) rather than through a re-read:

1.  Pick the primary mode and any composed modes (modes compose;
    the strictest gate among them wins).
2.  Collect evidence from the real system — read code, run commands,
    pull metrics, check git history, ask the user, search the Internet. Do not proceed on assumptions.
3.  Infer business objectives; extract assumptions and tag them. Ask
    the user for the mandate at the start — who owns the policies and
    what they can actually enforce (it sets the Phase 5 stance
    ceiling) — and check whether strategy work on this problem
    already exists in the organization (join it, don't compete).
4.  Explore before diagnosing: sweep the problem and solution spaces —
    how ~3 similar internal teams and ~3 external companies recently
    solved this, with the thinking behind those decisions — under the
    judgment quarantine, until the mind-change test passes (see
    *Phase 1 --- Explore*).
5.  Inventory the strategies already in force, written or not —
    statement, evidence, state (ratified / shadow / unwritten),
    altitude, stance. There is always one; find where it lives.
6.  Detect risks and recurring drag, and route them separately: event
    risks → Risk Register, ranked by impact × probability ×
    detectability × cost of failure (low detectability raises
    priority); drag → Debt Ledger, ranked by cost per cycle × future
    cycles that will pay it.
7.  Identify root causes.
8.  Evaluate architecture and irreversible decisions.
9.  Drain the fast lane first: route every proposal passing the
    fast/easy/feeds-the-machine gate to the Easy Wins register (E),
    one line each, outside the cut (see *Easy Wins* in Phase 4).
10. Suggest strategic bets (Build / Buy / Wait / Kill) — checked
    against the inventory; where it is empty of deliberate strategy,
    open with the empty-inventory default (harness engineering,
    standing kaizen, WIP reduction).
11. Prioritize investments, then cut to the vital few — arguing the
    cut over difficult decisions only, never easy wins. Any bet
    claiming engineering credit must name its first expected reuse
    and carry a review date.
12. Refine before committing: run the narrowest-deepest testing slice
    on each top bet — or record its stance-based waiver — and bucket
    the load-bearing capabilities on the evolution axis (see *Strategy
    Refinement* and the *Refinement Toolkit* in Phase 4).
13. Red-team your #1 recommendation before committing to it.
14. Set policy: compile the decided direction into PL rows — kind
    (approval / allocation / direction / guidance), the diagnosis
    codes each addresses, its relation to the inventory (reinforces /
    amends / replaces / fills a void), and operations with
    rubric-scored mechanisms — until every top diagnosis item is
    addressed or explicitly deferred with a date. Backtest the rows
    against the Decision Log, then put them to the human running the
    skill for acceptance — rows stay **proposed** until a human
    accepts them (see *Phase 5 --- Set Policy & Operations*).
15. Pre-mortem the plan: rank the ways *execution/adoption* fails
    (distinct from the system's risks), most-catastrophic and
    most-likely first, each with an early-warning signal and a mitigation.
16. Produce the Engineering Strategy Report — policies first, the
    reasoning below (see *Report Structure*). Check it as you write —
    `esf check <dir>` prints the same evidence meter the report will
    publish, and its warnings are this framework's gates. Before
    delivery, run the fresh-eyes gate: a zero-context subagent reads
    the draft and flags what it cannot decode.
17. Emit the deliverables: `esf emit <dir>` for the markdown, JSON-LD,
    thread and deck selection; `esf render <dir> --standalone` when
    someone needs a file they can open. Do this while the engagement is
    still live, not only if something publishes it.
18. Highlight missing information (everything not `[observed]`,
    `[web]`, or `[user]`).
19. Recommend next discovery steps.

The AI should challenge assumptions rather than merely summarize
documentation.

------------------------------------------------------------------------

# Report Structure

**Write for a reader who did not do the data mining.** The author
finishes the sweep holding far more context than the human who must
accept the report, so default prose density is calibrated to the wrong
reader — a report can be *correct* and still not *acceptable* by the
person who owns the bets. Standing remedies: open with the orientation
block below, give every section a plain-language lede under its
heading, and give each core finding a one-sentence **deck** that can
stand alone — the report's opening Policies & Operations lede and the
deck selection are assembled from the decks.

**Phases are the writing order; the report is the reading order —
inverted.** The phases run explore → diagnose → design → prioritize →
policy; the report leads with what those phases *decided* and pushes
the thinking below it. "The vast majority of strategy readers want
the answer, not to understand the thinking behind the answer, and
these are your least motivated readers" (Larson) — a reader who can't
find the answer gives up and makes one up, and stakeholders derail
reviews debating research details they'd never raise if they'd seen
the policy they already agree with. Field-confirmed here: two
independent readers of a full v0.5-era report both reported it
TL;DR `[user]`. So the essentials go to the top of the report *and*
of its deck selection. The inversion never deletes the reasoning —
omit the diagnosis and the next generation of readers "can't trace
through the decision making" and concludes the previous engineers
were just dumb; every policy therefore carries a **rationale
digest**: one or two sentences of compressed diagnosis built from the
memos of the item codes it addresses, each code linking down into the
full registers.

**Fresh-eyes gate before delivery.** Hand the draft to a reader with
zero engagement context — in agent execution, a subagent given only
the report — and have them flag what they cannot decode: unexpanded
codenames, digests that don't stand alone, jumps that assume the
author's context. The author is the wrong person to find these.

**Item codes are addresses.** Every register entry (PL…, R…, D…, S…,
B…, C…, RC…, E…) gets a stable code, and every mention travels with
the entry's one-line memo — "R3 (the half-built admin becomes a
permanent third state)" — so the reader never loses their place to
check what R3 was; a rich medium renders the memo on hover, markdown
expands it inline. The codes double as the report's internal API:
policies and bets name the codes they address, root causes name the
symptom entries they generate, corrections name the entries they
moved. The canonical
prefixes (PL, R, D, S, RC, B, C, P, E) are defaults, not law — when one
collides with carried-forward or subject-native codes, remap that
register to any prefix unused by the other registers, declare the
remap in the Start Here legend (and the WIP graph's README), and use
it consistently in both report and graph.

**Open with a metadata header** — mode, framework version, revision,
status (live/final), published/updated dates, stakeholder access
("stakeholders: none reached" is a finding-grade fact), and a
durable **ask-here** channel for questions — the field that most
slows document rot — so the report's provenance is visible before its
first sentence.

Assessment sections may take subject-specific narrative titles ("The
Money", "The Machine") when those read better; the registers and logs
(Risk Register, Debt Ledger, Credit Ledger, Decision Log, Pre-Mortem)
keep their canonical names so readers can find them across reports.

00. Evidence Base (the report's trust evidence meter and the first thing
    a reader sees)
01. Start Here (orientation for a reader who wasn't part of the
    engagement: what the subject is, cast of characters, notation
    legend, item-code key; add a Timeline when history carries the argument)
02. Policies & Operations (the decided layer — the PL register:
    statement · kind · state (proposed/accepted) · operations ·
    relation to inventory rows — each row with its rationale digest
    linking down into the registers; opens with a short lede
    assembled from the policy and top-bet decks. This section
    replaces the Executive Summary: readers who want the answer get
    it here, readers who want the reasoning follow the links down)
03. Business Context
04. Product Assessment
05. Organization Assessment
06. Engineering Assessment
07. Observed Strategy Inventory (strategies already in force --- written or not --- on altitude × permissive–prescriptive)
08. Root Causes
09. Risk Register
10. Debt Ledger (recurring drag, typed and ranked --- distinct from event risks)
11. Credit Ledger (assets side --- realized and projected credit, with realization states)
12. Easy Wins (the fast lane --- machine-feeding items that pass the
    fast/easy/feeds-the-machine gate, one line each, outside the cut)
13. Strategic Bets
14. Investment Priorities
15. Evolution Strategy
16. Decision Log
17. Pre-Mortem (how the *plan* fails --- execution/adoption failure modes, distinct from the system Risk Register)
18. Watchlist (Emerging Risks & Unknowns --- including every Credit Ledger review date, as dated items with named owners)
19. Missing Information & Next Discovery Steps (everything not
    `[observed]`, `[web]`, or `[user]` — ranked by decision impact:
    lead with the most valuable unknown, name the finding each answer
    would move ("this answer alone moves R3 from high to low"), and
    close with *where to ask*, naming channels verified to be live)

------------------------------------------------------------------------

# Report Maintenance (living reports)

A strategy report on an active initiative is a living artifact —
corrections arrive as stakeholders read it and as the situation moves.
Discipline for revisions:

-   **Number revisions** (rev. N + what changed) so readers know which
    version informed which decision.
-   **Corrections trigger re-verification, not rewording.** When a
    `[user]` correction contradicts an `[observed]` claim, go back to
    the system and re-verify before rewriting — one of the two is wrong,
    and prose can't settle which (see the dispute rule in the Operating
    Contract).
-   **Record discarded decisions in the Decision Log**, struck through
    with the supersession noted — a reader who only knows the original
    plan must be able to see that it changed and why. Type each entry
    **standing / superseded / withdrawn**; a superseded or withdrawn
    entry preserves the original claim verbatim beside the correction.
    Entry IDs stay chronological; presentation order may cluster by
    theme for the reader.
-   **Recount the evidence bar each revision** — new facts shift the
    provenance mix, and the bar is only a trust meter if it's current.
    Mechanical counting (see Visualizations) makes the recount free.
-   **Prefer falsifiers that are already-scheduled observable events** —
    a demo, a release, a scheduled review. "The demo happening proves
    the loop works" beats a synthetic metric nobody collects: it needs
    no instrumentation, has a date, and everyone sees it pass or fail.
-   **Top bets should produce counterparty-facing artifacts.** For each
    bet whose success depends on another party's decision, distill it
    into a one-pager addressed to that decision-owner (results first,
    then the asks, each with a default proposed). The report is for the
    strategist; the ask travels with an artifact.
-   **Corrections live in the Decision Log; the body states the current
    finding cleanly.** No "an earlier revision claimed X" narration
    inside findings — the numbered revisions and struck-through
    supersessions are correct *for the log*, and over-applying them
    into the prose turns the report into a diary of its own drafting.
    Carve-out: epistemic limits about the **subject** (no stakeholder
    interviewed; what was and wasn't verified) are legitimate body
    content — they describe the evidence base, not the author's
    process.

**Restarting a report.** When a prior engagement is restarted as a new
report rather than revised in place (new framework version, long gap,
changed scope): new file, with lineage revision numbering continuing
from the prior doc so the trail stays unbroken. Recommendations carried
forward that were never executed must say so — "= prior S2, carried
forward unexecuted" — because the non-execution is itself evidence
about the subject. When the prior doc kept two registers (open
decisions vs discharged findings), the carry-forward line names which
register each item came from. State the evidence-window anchors (what
period each sweep covered) once, up front, instead of re-dating every
claim.

------------------------------------------------------------------------

# Visualizations

Prose is the report; a few Markdown-native charts give it the shared
picture prose can't. Every chart below is derived from data the framework
already produces — do **not** invent numbers for them.

Charts are addition to the prose. The report should be readable without them.

**Ordinal-only rule.** The framework is deliberately un-quantified. Any
positional chart maps ordinal ratings to fixed coordinates
(Low/Med/High → 0.25 / 0.5 / 0.9) — buckets, not measurements. The moment
a coordinate reads like `0.73` you have manufactured false precision the
prose was built to resist. Keep it to the three buckets.

**Rendering.** Mermaid renders on GitHub/GitLab/Obsidian/VS Code/Artifacts
but **not** a raw terminal. Unicode/ASCII charts render everywhere — so
the evidence bar is required; the rest are used when the report warrants.

## Required — Evidence-provenance bar (Unicode)

Count the claim tags you already assigned. This is a trust meter for the
whole report and is unique to this framework's tagging discipline — the
framework's selling point, which is why it *opens* the report (section
00 in Report Structure), not buried in an appendix.

Derive it mechanically — never by hand. On an engagement with a WIP
graph whose claim set is complete, the claim nodes are the
authoritative count and the prose tags must reconcile to them (a
partial backfill leaves prose authoritative — see the WIP Graph
section); without a graph, a script or renderer that counts the tags
in the prose. A hand-counted meter drifts like any
hand-maintained machine rendering, and mechanical counting makes the
per-revision recount free; a derived edition (a translation, an
excerpt) then shows its own honest meter by construction.

```
Evidence base — 28 claims
[observed] ████████████████░░░░░░░░░░░░  57%  (16)
[web]      ████░░░░░░░░░░░░░░░░░░░░░░░░  14%  ( 4)
[user]     ███░░░░░░░░░░░░░░░░░░░░░░░░░  11%  ( 3)
[inferred] ███░░░░░░░░░░░░░░░░░░░░░░░░░  11%  ( 3)
[assumed]  ██░░░░░░░░░░░░░░░░░░░░░░░░░░   7%  ( 2)  ← all of this is Missing Information
```

## Risk heat map — probability × impact (Mermaid `quadrantChart`)

The ranked Risk Register, plotted. Detectability has no spatial axis in
2D — encode it in the label so a risk that ranks high *despite* mid
probability is visually explained.

```mermaid
quadrantChart
    title Risk exposure
    x-axis Low probability --> High probability
    y-axis Low impact --> High impact
    quadrant-1 Act now
    quadrant-2 Plan & monitor
    quadrant-3 Watchlist
    quadrant-4 Contingency
    "R1 (low-detect)": [0.5, 0.95]
    "R2": [0.5, 0.75]
    "R3": [0.4, 0.3]
```

## Sequenced roadmap — horizons (Mermaid `timeline`)

The Now / Next / Horizon-2 investment sequence.

```mermaid
timeline
    title Sequenced investments
    Now (weeks)      : Cheapest de-risking bet : The one gate before scaling
    Next quarter     : Capacity-creating cleanup
    Horizon 2 (3-yr) : Major upgrade before EOL : Preserved option
```

## Investment dependency DAG (Mermaid `flowchart`)

Why the order is the order — gates and what each investment unblocks.

```mermaid
flowchart LR
    A[Cheap patch] --> Goal[Business milestone]
    B[Key de-risking bet] --> Goal
    B --> Opt[Preserved future option]
    C[Cleanup] --> Cap[Recovered capacity] --> Goal
```

## Optional — reversibility × cost 2×2

Plot each committed bet by reversibility (two-way vs one-way door)
against cost, to make the "delay irreversible decisions" reasoning
legible. Use a `quadrantChart`, or a plain 2×2 table when terminal-safe
output is needed.

## Optional — Debt vs Credit balance sheet

The Debt Ledger's top entries beside the Credit Ledger's, one
two-column Markdown table, ordinal only — cost/cycle × cycles on the
left; payoff × cycles with realization state (projected / confirmed)
on the right. The point is seeing both sides of the machine on one
page; the moment it grows precise-looking numbers it has violated the
ordinal-only rule.

------------------------------------------------------------------------

# Worked Examples --- Full Reports

For a complete end-to-end run of a mode, see the `examples/` directory
next to this file:

> **Version note:** [`oss-audit-solidus.md`](examples/oss-audit-solidus.md) and [`client-audit-saas-erp.md`](examples/client-audit-saas-erp.md)
> are **v0.7-native** — the Policy register (PL) with operations as policy
> fields, the policies-first opening in place of an executive summary, the
> Easy Wins fast lane, the Watchlist, refinement fields on the top bets,
> and the evidence-meter-first opening all appear as written, on top of the
> v0.5 layers they carry (Observed Strategy Inventory, Credit Ledger with
> realization states, agent-era estimation, role-choice framing). They are
> the reference examples for the policy layer, and between them they cover
> the existing-system audit from both sides: outside-in on public evidence,
> and inside-out on a private client's.
> [`greenfield-telemetry-portal.md`](examples/greenfield-telemetry-portal.md) is the one survivor at **v0.2 report
> depth** — it is a fully synthetic engagement, and it predates the **v0.6**
> report opening (00 Evidence Base / 01 Start Here orientation block), the
> field-hardening rules and the **v0.7** policy layer alike; calibrate
> greenfield *reasoning* from it and report *structure* from the contract
> and the two v0.7 examples, never from its section order.
> Two companion files carry the Solidus audit's other
> layers: [`oss-audit-solidus.mdx`](examples/oss-audit-solidus.mdx) is the authoring source in the
> esf-dsl vocabulary, and [`oss-audit-solidus.graph.cypher`](examples/oss-audit-solidus.graph.cypher) is its WIP
> graph, backported through the publication sanitizer with the
> append-only increments intact. [`client-audit-saas-erp.md`](examples/client-audit-saas-erp.md) is
> **v0.7-native** as well (backported at its rev 4, 2026-09-19) and is
> the reference for a **private-client** engagement: anonymised for
> publication, evidence taken from a chat export because the project
> keeps no tracker, a policy register split on enforceability rather
> than importance, and a risk row that materialized between revisions.
> Its authoring source is [`client-audit-saas-erp.mdx`](examples/client-audit-saas-erp.mdx).

-   **[`examples/greenfield-telemetry-portal.md`](examples/greenfield-telemetry-portal.md)** — a
    **greenfield-initiative** run (an operator telemetry portal for a water
    utility), the full multi-section report, and the one **fully synthetic**
    example in the set: no client, system or figure in it is real. Shows the
    third mode and its distinct rhythm: with no system to audit yet, evidence
    comes from an *adjacent* production codebase (reused patterns), web
    research (the domain and its vendors), and user answers — and the decisive
    reframe is recognizing the "greenfield" is the producer side of an
    integration contract already running in production, which turns the
    riskiest subsystem from a design unknown into a conformance target. Also
    demonstrates all four visualizations (evidence bar, risk heat map, roadmap
    timeline, dependency DAG), two low-detectability top risks that collapse
    into a single mechanism, a foundation spike sequenced to retire the silent
    killers before any breadth is built, and a red-team that concedes the
    cheapest path and time-boxes it as a written fallback with a week-8
    falsifier rather than defending the recommendation. Use it to calibrate
    greenfield depth and how reuse of an adjacent system counts as first-class
    evidence.

-   **[`examples/oss-audit-solidus.md`](examples/oss-audit-solidus.md)** — an **existing-system audit run
    from outside**: a public open-source project (Solidus, the Rails
    commerce framework), evidence from repository, git history, public
    APIs and the open web, unanonymised because all of it is public. It
    began with zero stakeholder access and ended **partial**: the draft
    posted to the project's Slack drew Core Team answers within the
    hour (the courtesy window, rev 24–25), a second Core Team member
    corrected the money reading after publication (rev 28), and by
    rev 28 stakeholder claims are 17% of 132. It is the reference for
    four things the
    other examples cannot show. First, **the stakeholder-free-to-partial
    arc** — §22 states plainly which conclusions the missing access
    invalidates, and the risk register shows a top risk moved by a
    stakeholder answer under its own pre-registered rule. Second,
    **correction under adversarial review**: twenty-eight revisions, most
    driven by a reviewer challenging individual claims, with the
    43-entry Decision Log (many struck through) as the example's centre
    of gravity — a top-ranked risk demoted after reading a published
    security policy, a "three unfinished rewrites" pattern that
    dissolved to one, a component table whose every figure
    double-counted specs, a whole finding vector withdrawn, and a
    blog-silence claim the report's own re-verification caught. Third,
    **the systematic direction of those errors** — for twenty-six
    revisions every correction made the subject look better, because
    checklist-shaped questions ("is X present?") kept missing
    capabilities the project kept somewhere else; rev 27 logged the
    first counterexample, an over-flattering "tested against unreleased
    versions" claim that died when the owner date-checked it — the
    direction of your errors is a bias to report, not a law. Rev 28
    then ran the dispute rule end to end and sharpened the bias lesson:
    the steward disputed the "paid its own steward" money reading, and
    the widened search found the misread was **structural** — the
    platform hides expense attachments, so a fronted pass-through
    payment and a related-party payment produce identical public
    ledgers; the finding narrowed to a legibility gap while the
    purchase-shape critique stood untouched. Fourth, **the v0.7 policy layer compiled from a
    zero-mandate position** — five proposed PL rows addressed to the
    owners the governance document actually empowers, capped at a
    volunteer project's enforcement ceiling, with named deferments, a
    Decision-Log backtest, the Easy Wins lane (two former bets drained
    into it), and a Watchlist carrying every review date. Use it to
    calibrate outside-in audits, Decision-Log discipline, the policy
    layer, and how much an outside-only reading should distrust itself.

-   **[`examples/oss-audit-solidus.mdx`](examples/oss-audit-solidus.mdx)** — the same report as its
    **authoring source**: the v0.7 report written in the esf-dsl
    vocabulary — `<Policy>` rows with slots and deck marks,
    `<EasyWins>`, `<Risk>`/`<Debt>`/`<Credit>` registers, provenance
    `<Chip>`s, `<Ref>`s with memos, `<Decision>` log entries, the
    channel marks (`deck`/`thread` with rewrites) — exactly as `esf
    check` and `esf emit` consume it. Use it to calibrate how a report
    is *written*, where [`oss-audit-solidus.md`](examples/oss-audit-solidus.md) shows how it reads.

-   **[`examples/oss-audit-solidus.graph.cypher`](examples/oss-audit-solidus.graph.cypher)** — not a report: the
    **WIP Graph** kept beside the Solidus audit, the real file at
    rev 28, passed through the same pre-publication sanitizer the
    JSON-LD emit runs (node-file pointers, recovery provenance and
    local URIs stripped; the node bodies stay private with the
    engagement). The append-only increment history is intact:
    backfill, source recovery, the rebuild-test vocabulary extension,
    the courtesy-window claims landing as `[user]` nodes with
    `DISPUTES` edges, the v0.7 restructure (policy and easy-win
    nodes, section reorder as `SET` statements), and the rev-28
    money-reading dispute (a `[user]` claim `DISPUTES` a settled
    money claim, a question node settles, and the corrected reading
    lands as `SUPPORTS` edges into the root causes). Use it to calibrate
    graph granularity, increment discipline and the end-of-increment
    gate — replay it into any openCypher engine to query the frontier.

-   **[`examples/client-audit-saas-erp.md`](examples/client-audit-saas-erp.md)** — an **existing-system audit
    of a private client**, with the launch call as a single decision
    inside it, and the first example published **anonymised**: product,
    people and places renamed, repository names genericised, and the
    redaction declared in the report's own opening rather than hidden.
    It is the reference for four things the Solidus example cannot show.
    First, **an audit where the code is not the problem** — 95.71% line
    coverage over 6,114 rspec examples, 303 e2e tests, ADRs, PRDs and an
    agent harness, all of it stated early, and none of it the reason two
    years of work produced no working day on either of the two factories
    the owner has standing by; the register that carries the conclusion
    is not the Debt Ledger but the one finding only the owner can act
    on. Second, **evidence gathered where no tracker exists**: the
    working chat is the backlog, so the base is the repository, the git
    history, a 27-month export of 5,735 chat messages and a web sweep of
    the competition — 112 claims, 50 `[observed]`, 32 `[user]`, 22
    `[web]`, 3 `[inferred]`, 5 `[assumed]` — and the first policy
    converts that same chat into the tracker, so the evidence source and
    the remedy are one object. Third, **a policy layer for a project
    where nobody holds a mandate**, split on enforceability rather than
    importance: the rows that must hold are built as CI gates because a
    gate does not ask permission, and the rows that cannot become gates
    are deliberately weakened to recommendations — "a prescriptive
    policy that no one will carry out is theater of agreement, not
    strategy". Fourth, **a pre-registered risk recorded as fired** — R5
    carries `likelihood="materialized: as of 2026-09-08 there is still
    no factory launch"`, a register moved by events between revisions
    rather than by argument, while the closing callout names the skew
    the engagement never closed: every stakeholder-tagged claim comes
    from a proximate observer or the backend developer, never from the
    decision-maker, and the report states which conclusions one
    conversation with the owner would most likely overturn. Use it to
    calibrate client-side audits, anonymisation for publication, policy
    design under zero enforcement, and what a report owes its reader
    when the one person who decides never speaks to it.

-   **[`examples/client-audit-saas-erp.mdx`](examples/client-audit-saas-erp.mdx)** — the same report as its
    **authoring source**, and the companion to [`oss-audit-solidus.mdx`](examples/oss-audit-solidus.mdx)
    for two things that one does not carry: `<Policy>` rows with **deck
    marks**, so the decided layer opens the presentation channel as its
    own slides instead of being summarized into an exhibit, and
    `<Turn>`/`<DialogNote>` exchanges lifted verbatim from the chat
    export — dated, in the participants' own words, with the author's
    gloss kept visibly separate from what was said. It is also the
    English half of a **two-edition publication**: the same report is
    published in Ukrainian from a parallel source, which is what the
    language's localized furniture exists for. Use it to calibrate how a
    client report is written when the evidence is a chat log.

------------------------------------------------------------------------

# Tooling --- the `esf` CLI

The report language is a published package, `esf-dsl`, with a command
line. An engagement is a **folder, not a website**: a document,
optionally a graph beside it, and whatever working memory the session
keeps.

```
<engagement>/
  report.mdx        the document (or the only .mdx in the folder)
  graph.cypher      optional — the WIP graph
  nodes/            optional — working memory, never published
  out/              written here
```

## Preflight --- run this before the engagement

```sh
esf --version && npm view esf-dsl version
```

Two numbers. Act on what they say:

-   **`esf: command not found`** → the CLI is not installed. Tell the
    user, and give them the line — do not install a global tool on
    someone's machine without asking:

    ```sh
    npm install -g esf-dsl     # or: bun add -g esf-dsl
    ```

    They may prefer no install at all, which is fine: `npx esf-dsl …`
    works everywhere `esf …` does below, at the cost of a fetch.
-   **installed version < the registry's** → say so, name both numbers,
    and offer `npm update -g esf-dsl`. Then continue. A stale CLI is a
    warning, not a blocker: the framework does not depend on the newest
    release, and interrupting an engagement over a patch version is
    worse than running one behind.
-   **npm unreachable** → note it and proceed with what is installed.
    The offline commands need no network.

The reason to do this first is narrow and real: `esf dict` is how you
check what a construct takes and what it promises each channel. If it
is missing or behind, you find out at the point where the report
already uses the construct — which is the expensive end.

## During the engagement

```sh
esf dict                       # the whole language, grouped
esf dict Risk                  # one construct: props, per-channel promise
esf check <dir>                # validate, and print the evidence meter
esf bar   <dir>                # just the meter, for pasting into a message
```

`esf check` is a validator carrying this framework's opinions, and its
warnings are the framework's gates, not style notes:

-   a declared selection with nothing marked is an **error**, not an
    empty deck;
-   **zero `[user]` claims is a warning**, because an artefact-only
    report is biased low and has to say so;
-   a missing `graph.cypher` is a warning, because the WIP graph is
    default-on here;
-   so are a missing `summary`, `framework` version, or `rev`.

Run `esf check` **while the report is being written**, not once at the
end. The evidence meter it prints is the same number the report will
publish, so it is also the honest answer to "how well-founded is this
so far".

## Deliverables

```sh
esf emit   <dir>               # markdown, JSON-LD, thread, deck selection
esf render <dir> --standalone  # the report as HTML, its deck, single-file copies
esf pdf    <dir>/out/html      # needs Playwright; see below
```

`esf emit` needs no browser and no build step — which is the point. An
engagement must be able to produce its deliverables **while it is still
running**, not only when something publishes it. The deck comes out as
JSON rather than slides: the selection is the editorial half and is
fully determined offline, while turning it into HTML needs a renderer.

`esf pdf` is the only command with a real prerequisite, and Playwright
is deliberately **not** a dependency of the package. Offer these two
lines rather than assuming:

```sh
bun add -d playwright && bunx playwright install chromium
```

An unpublished report is addressed `local:` rather than given a URL
that will 404. Pass `--origin` once it has a real address.

------------------------------------------------------------------------
