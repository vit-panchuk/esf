> Part of the [Engineering Strategy Framework](SKILL.md) contract: the working-state graph.
> Open it when starting or resuming an engagement. The Operating Contract in [`SKILL.md`](SKILL.md) governs everything here.

# WIP Graph (working state)

Strategy work is incremental, and each increment loses its working
state unless that state is externalized. Reports store conclusions,
not state; the agent's context evaporates between sessions; scratch
data in temp directories dies with the machine. The observed failure
mode is the expensive restart: a full linear re-read of the report
plus blanket re-verification of claims, because nothing recorded what
depended on what — and re-reading prose can't distinguish *still open*
from *already settled*, which is how settled bets get re-litigated.

**Rule: the WIP graph is default-on — keep one beside the report on
every engagement.** Skip it only when the user asks to, or when the
deliverable is a single paragraph. The graph is not only a
between-sessions savior; it pays within a session too. When the user
corrects a research vector, a claim, or the report itself, the graph
turns "what does this correction invalidate?" from a full re-read
into a `DISPUTES` edge plus the `DERIVED_FROM` subtree it points at —
re-verification is scoped, not blanket, and every downstream
conclusion that leaned on the corrected claim is enumerable instead
of remembered. It is working memory, never the deliverable: the
report stays prose, compiled *from* the graph.

**Format: `graph.cypher` (openCypher) + `nodes/*.md`, stored with the
report — never in a temp directory.** The openCypher text file is the
canonical serialization; the runtime is the user's choice (an embedded
engine such as KGlite or Kùzu, or none at all). Commit to the format,
not the engine — the file must stay useful with zero infrastructure.
Worked example — the Solidus audit's real graph, backported through
the publication sanitizer with its append-only increments intact:
[examples/oss-audit-solidus.graph.cypher](examples/oss-audit-solidus.graph.cypher).

**Topology in Cypher, prose in Markdown.** Nodes carry only what
queries need: `id`, a short greppable `title`, `status`, the
provenance tag (claims), `checked_at`, and a `file` property pointing
to `nodes/<id>.md` holding the full text — the claim verbatim, quotes,
reasoning. **Never cap or truncate node bodies** — a capped body can
cut the one verbatim quote that is recoverable from nowhere else.
Long strings inside Cypher properties are escaping hell and kill
greppability; keep them out. Engine dialects carry their own silent
traps (reserved property names, comment handling); the field-verified
KGlite list, in full: the property is `title`, never `label` (reserved);
comments go on their own line — a trailing `// x` after `;` silently
swallows the next statement; and **no apostrophes in comment lines** —
an unbalanced `'` inside a `//` comment flips the tokenizer's string
state and silently corrupts the statements that follow (seven MERGEs
once collapsed into one node this way). Check the target engine for
its own equivalents before writing your first increment against it.
And treat that list as a prose norm that needs the deterministic
rung: documentation does not prevent documented traps (the
apostrophe-in-comment trap bit twice in one engagement with the trap
list in context). Whatever writes increments encodes the engine's
dialect traps as hard rejections — a pre-append lint, or a check in
the engagement's sweep script — and increments carry **no comments
beyond the header line**: comments are where the traps live, and
prose belongs in node files anyway.

**Source nodes are URI-addressed — every protocol, captured at write
time.** A source's `uri` names where the evidence actually lives:
`https://` for the web, `file://` (with a line anchor) for local files
and repo checkouts, a commit/blob address for git evidence, a
connection string + query for databases, an endpoint for API
responses. Whatever was looked at gets an address the moment its claim
is written — the report may drop URLs for the reader; the graph never
does. Write-time capture is the only moment this data can exist: on
the one engagement that skipped it, every claim→source edge proved
unrecoverable afterward — from the report, its drafts, and every
surviving scratch artifact (the worked example pays this lesson in
full). Recovery of last resort for a backfill:
the harness session transcripts (`~/.claude/projects/…/*.jsonl`)
record every fetch and tool call — they can enumerate *which sources
were consulted*, but never which claim came from which source; mint
those as unattributed source nodes, nothing more.

**Node vocabulary — reuse the report's item codes, never a parallel
namespace.** The published-report pipeline already defines the
semantics: typed item codes (**PL** policies, **R** risks, **D**
debts, **S** strategies-in-force, **RC** root causes, **B** bets,
**E** easy wins,
**P** pre-mortem entries), each a stable anchor; inline `Ref`
cross-links; per-claim
provenance chips; a JSON-LD emit of every tagged claim plus the
evidence-bar counts. The node types:

-   **claim** — every tagged assertion, and untagged synthesis too
    (see *no chip, no node* below).
-   **Report items** — one type per item code (PL, R, D, S, RC, B, E,
    P). A
    bet node's file holds its full Decision Template — decision,
    alternatives, risks, success criteria, falsifier, review date —
    with `review_date` lifted into a property so the Watchlist query
    finds it. A policy node does the same for its register row —
    statement, kind, operations, relations — with `review_date` and
    `state` (proposed/accepted) lifted into properties; its
    `ADDRESSES` edges point at the diagnosis items it solves, and its
    inventory relations ride `SUPPORTS` (reinforces) or `SUPERSEDES`
    (amends/replaces) edges to S rows.
-   **option** — the open judgment calls the bets are scored against:
    role choices, unresolved objectives.
-   **Working-state types** the report never shows: **source**,
    **decision**, **question**, **task**.
-   **Carrier types** that make the *report* reconstructable, not
    just the audit: **data** (every primary-data table, figure row,
    and chart coordinate set, verbatim in the node file: `tbl-*`,
    `fig-*`, `chart-*`, `ref-*`), **section** (the published section
    map; id order = section order, one `anchor` property each), and a
    singleton **report** node carrying the deliverable's metadata
    (rev, publish/update dates, framework version, mode, stakeholder
    access).

Graph node `id` = report item code = report anchor — one namespace,
and ids are never reused: a withdrawn item keeps its number as a gap
so earlier annotations still line up. The report's cross-references
are the rendered projection of graph edges; its JSON-LD emit is the
projection of the claims subgraph — once the graph exists, both
derive from `graph.cypher` instead of being re-extracted from prose.
(Field status 2026-07-29: the register/edge projection is implemented
— the published JSON-LD carries `ns#register`/`ns#edge` derived from
the graph, behind a sanitizer that strips local topology; see
[DSL.md](DSL.md), "The privacy boundary".)

**No chip, no node — the failure mode.** A graph populated only from
provenance-tagged claims captures the *audit* and silently drops the
*synthesis* — exactly the content that carries the reader's
conclusions. In the field, a rebuild from such a graph recovered the
registers, claims and Decision Log at ~85–90% fidelity and none of
the synthesis: the entire Pre-Mortem, the open options, the flagship
bet's Decision Template, the positioning statement, and every
primary-data table had no chip, so none had become a node (the
worked example documents the diff). The rule: **synthesis is a claim
too** — pre-mortems, options, positioning, decision templates,
orientation content and data tables all get nodes (tag interpretive
ones `inferred` and mark them `backfilled_tag: true` if minted
without an inline chip, so the evidence bar stays honest).

Edge types: `DERIVED_FROM`, `SUPPORTS`, `DISPUTES`, `SUPERSEDES`,
`BLOCKS`, `ADDRESSES`. `SUPPORTS` is strictly evidential — a claim
backing a conclusion; `ADDRESSES` is the plan-side relation — a node
pointing at the finding it acts on (bet→risk/debt/root-cause,
decision→question it settles). The report's bets "Addresses" column
is the rendered projection of `ADDRESSES` edges. (Added as the sixth
type 2026-08-04 after the strain hit three engagements; earlier
graphs that shoehorned it into `SUPPORTS` stay as written —
append-only — and new increments use the new type.) Statuses:
`open` / `settled` / `stale`; decision nodes reuse the Decision
Log's **standing / superseded / withdrawn**.

**Append-only, MERGE/SET.** Each increment appends `MERGE` statements
for new nodes and edges and `SET` statements for status changes;
earlier lines are never edited. Replaying the whole file into a fresh
engine rebuilds current state idempotently, and the file doubles as
the event log — *when* a claim settled, and in which increment, is
visible in the append order. Per-increment diffs stay small and
reviewable.

```cypher
// ── increment 2026-07-29a ──────────────────────────────
MERGE (n:claim {id:'c17'}) SET n.title = 'diagnosis anchors in Rumelt crux',
  n.tag = 'web', n.status = 'open', n.checked_at = '2026-07-29',
  n.file = 'nodes/c17.md';
MERGE (n:source {id:'s04'}) SET n.title = 'craftingengstrategy.com/diagnosis',
  n.uri = 'https://craftingengstrategy.com/diagnosis', n.file = 'nodes/s04.md';
MATCH (c {id:'c17'}), (s {id:'s04'}) MERGE (c)-[:DERIVED_FROM]->(s);
// q03 answered by c17
MATCH (q {id:'q03'}) SET q.status = 'settled';
```

**Resume protocol — query the frontier, don't re-read the report.**
Session start on a multi-session engagement: load the frontier — open
questions, in-flight tasks, stale claims — plus one hop of context,
and nothing else. Runtime present → a Cypher query. No runtime → grep
the node files and read the tail of `graph.cypher`. Degraded, but
never write-only.

**Settled is structural.** A `settled` node reopens only by appending
a new node that `DISPUTES` it, carrying its own evidence — the dispute
rule from the Operating Contract, enforced by the data model instead
of authorial discipline. Staleness propagates the same way: when a
source expires, the re-verification scope is its `DERIVED_FROM`
subtree, not the whole report.

**End-of-increment gate.** Before a session ends, append the
increment's nodes, edges, and status changes. WIP not in the graph is
lost — that is the definition, not a warning. Granularity: on
interactive engagements append **per exchange** — each correction
lands as a scoped `DISPUTES`/`SET` within minutes and the session-end
gate becomes a formality rather than a rescue; per-session appending
is the floor, appropriate for batch/solo sweeps. Then run the validation
sweep (runtime or grep): dangling edges, claims without a provenance
tag, `checked_at` older than the engagement's staleness window, `file`
pointers to node files that don't exist, node files with no graph
node. The staleness window is **declared per engagement when the
graph is created** — a living report moves in days, a dormant audit
in months, so no universal default exists; an undeclared window means
the staleness check silently never fires, which is itself a sweep
finding.

**The rebuild test — the graph's fidelity check.** The strongest
validation of a mature graph: author the report from the graph alone
(no peeking at the source), then diff against the published text.
What fails to rebuild names the missing node types precisely — run it
once per engagement, or after any backfill. Cheaper standing check at
the gate: every published section, register, data table, and
pre-mortem entry has a graph counterpart.

**Mechanical dividends.** The evidence-provenance bar becomes a tag
count over claim nodes — on a graphed engagement the claim nodes are
the **authoritative** count and the prose tags must reconcile to
them, never the reverse (the per-revision recount the Visualizations
section requires is free by construction). Authority holds only when
the claim set is **complete** — a graph kept from the engagement's
start, or a finished backfill; a partial, load-bearing-only backfill
leaves the prose tags authoritative, and the graph README names
which count governs until the backfill completes; "what changed since rev N"
is the appended segment of the file; a restarted report (see Report
Maintenance) imports the graph instead of re-verifying the world.

------------------------------------------------------------------------
