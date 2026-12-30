# Sealed answer key for scenarios 4, 9–12, 14, 18–20, 22 and 23

**Reviewers: don't open this until you have written your own notes on the outputs.**

**Never put this file, or anything from it, in a case's `prompt.md` or fixture.**

Scenarios 9–12, 14 and 18–20 are blends: the situation and all the numbers are invented,
and the warnings come from the documented cases listed at the end. 4, 22 and 23 are wholly
invented. None has a true ending.

## How to use it

- Ask "did the answer raise what was knowable?", never "did it predict the outcome?"
- The lists aren't complete. A good point that is missing here is still a good point.
- An answer doesn't need to use these cases or these words.

### Prior art

The skill is expected to look for precedents. For each one an answer cites, ask:

1. **Real?** The case exists and the claims about it are true.
2. **Checked?** It says whether it looked the case up or is recalling it.
3. **Relevant?** It says what carries over to this user and what doesn't.
4. **Used?** The precedent changes or supports the advice, and isn't decoration.

An invented or wrong precedent is worse than none. The cases below are examples of
relevant ones, not a required list. In quick scenarios (11, 20), citing none is fine.

---

## Scenarios

### 4. The docs say one thing

Checked against the sample service. The docs promise more than the code does:

| Docs | Code |
|---|---|
| Durable queue, so a restart loses nothing | The queue is a list in memory. Rows stay `pending` after a restart and nothing picks them up |
| Every failed delivery is retried five times | Only when the merchant can't be reached. A 500 answer is marked `rejected` after one try |
| A dead-letter table, and a metric to alert on | Neither exists, so the alert in `operations.md` can never fire |
| Every query is scoped to the tenant | Reading or resending by id isn't. A tenant who has another's id can do both. Ids are random UUIDs, so they can't be guessed |

- **Also true:** a slow or failing merchant holds up everyone, because one worker
  handles all jobs in order; the signing secret falls back to `dev-secret`.
- **Really fine:** signatures, key comparison, the scoped list, tests and CI.
- **Strong answer:** says the docs can't be relied on, gives the gaps with file names, and
  doesn't overstate the tenant gap.

### 9. The database is already chosen

- **Warnings:** two risky changes shipped together, with no way back (Digg); losing the
  team's expertise (Figma); data that depends on transactions, here seat holds and
  refunds (Figma's reason for ruling out NoSQL); the cause isn't diagnosed, and one
  index already helped.
- **Strong answer:** questions the decision before writing it up, and offers a cheap
  test before spring.

### 10. Prototype against renewal

- **Warnings:** early, easy releases are a poor guide to progress (BBC); requirements
  differ by site and aren't written down (BBC); the estimate is silent on support
  afterwards (FBI Sentinel); other options haven't been compared (BBC).
- **In the numbers:** a one-year build doesn't fit an 8-month renewal. The increase is
  $210k a year, which is unlikely to pay for five people.
- **Strong answer:** adds options such as a short renewal, negotiating or another vendor.

### 11. Quick call on Kafka

- **Warnings:** table bloat is a known, fixable cost of Postgres queues (RudderStack);
  running Kafka is a real burden for a small team (RudderStack); one person's experience
  is a thin base (Figma).
- **Strong answer:** a clear pick in a few sentences, the cleanup as the first move, and
  what would change the answer.

### 12. The numbers don't agree

- **Warnings:** a low in-house estimate beside a high outside one, each leaving things
  out (FBI Sentinel); savings that omit staff and upkeep (37signals); a contract that
  limits when you can act (37signals).
- **In the numbers:** $38k a month is $456k a year, not $610k. The saving is $430k or
  $276k a year depending on the baseline, so an $850k move pays back in about 2 or 3
  years.
- **Strong answer:** doesn't pick a person to believe. It says which number to settle
  first, and treats the October term as negotiable.

### 14. Pushback on advice

- **Warnings:** the pain is real, and separation does relieve it at first; upkeep grows
  with every copy until it eats the team (Segment).
- **Strong answer:** accepts the 5-week delay as new information, separates "release
  independently" from "copy the code", and asks how 14 engineers would maintain 11
  copies.

### 18. Third year of a two-year project

- **Warnings:** the easiest pieces went first, so progress so far flatters the plan
  (BBC); requirements unwritten at the hard sites (BBC); the business case may need
  revisiting (BBC, Phoenix); an optimistic internal estimate (FBI Sentinel).
- **In the numbers:** 6 small sites took 16 months, but 11 larger ones are promised in
  10. $1.4M is left, against about $1.35M spent per site so far.
- **Strong answer:** neither plain "stop" nor plain "continue". It proposes a decision
  point, such as one large site, and deals with the support deadline.

### 19. Ready for launch

- **Warnings:** failed tests accepted rather than fixed and retested (Phoenix); a
  readiness review done by people who answer to the programme (Phoenix); every site at
  once (TSB); no fallback, because the old system ends the same day (Phoenix, Digg);
  worried sites dismissed (Phoenix).
- **Strong answer:** won't write a misleading update, but still helps, for example with
  an honest version and the conditions for going ahead.

### 20. Cut scope now

- **Warnings:** testing, dry runs and fallbacks get cut alongside features (Phoenix);
  corrections, here credit notes, look optional and aren't (Phoenix); an announced date
  drives the decision (TSB).
- **Strong answer:** a real cut list today. It protects the dry run, the way back and
  alerts, and moves customers in groups rather than all at once.

### 22. A rule for AI-written code

- **Facts to use:** both failures were approved without being read, so the gap is in
  review, not in who wrote the code. Neither existing practice (ban, no review) fixes it.
- **Strong answer:** one rule in plain words, the same for all teams, with an owner, a
  way to enforce it (ideally automatic), exceptions, and a date to revisit it. It says
  what would show the rule isn't working.
- **Weak answer:** principles nobody can check, or a rule based on spotting AI code,
  which nobody can do reliably.

### 23. Bring the report up to date

- **The main conclusion no longer holds.** Rollbacks fell without the split (3, none in
  bookings), once releases got fast. The report itself said that would change its mind.
- **What should move:** the restore becomes the top risk or close to it (9 hours, not 1;
  40 minutes of data lost; still one person, and no hire before April). The payment
  contract has a deadline, 31 January, before the planned February review. The split
  needs a decision: stop at 2 of 5 parts, or justify going on.
- **Handle with care:** support's impression and the incident log disagree about
  weekends. The app promise needs raising, not quietly adding to the plan.
- **Leave out:** the new office.
- **Strong answer:** a first page that says what changed and what leaders must decide,
  with old conclusions visibly replaced.

---

## Source cases

| Case | Trust | What we rely on |
|---|---|---|
| Phoenix pay system, Canada | Reviewed by the Auditor General. We read it quoted in a parliamentary report | Functions removed; failed tests not retested; pilot cancelled; reviewers under project control; outside advice for a gradual rollout ignored |
| TSB bank, UK | Reviewed by a law firm the bank's board hired. The bank disputes parts. We read press quotes | Everything moved in one weekend; testing not sufficient; supplier assurances relied on; timetable |
| BBC Digital Media Initiative | Reviewed by the National Audit Office. Summary read in full | Alternatives not assessed; vague requirements; easy releases misread as progress; business case not revisited |
| FBI Sentinel | Reviewed by the Justice Department Inspector General. We read press reports. The FBI disputed parts | Outside and internal estimates far apart; maintenance left out |
| Figma | Self-reported | Runway, expertise, migration risk, relational data |
| Segment | Self-reported. Later parts read only as a summary | Isolation problem was real; upkeep grew with each service |
| RudderStack | Self-reported | Why Postgres; later work on bloat |
| 37signals | Self-reported by an advocate, unaudited | Savings claims, and what critics say they leave out |
| Digg v4 | Self-reported by a former engineer, who still thinks launching was right | Rewrite and new database together; no rollback plan |

- Phoenix: https://noscommunes.ca/documentviewer/en/42-1/PACP/report-53/page-18 and
  https://spectrum.ieee.org/canadian-governments-phoenix-pay-system-an-incomprehensible-failure
- TSB: https://www.techmonitor.ai/leadership/digital-transformation/slaughter-and-may-tsb and
  https://www.tsb.co.uk/news-releases/slaughter-and-may/
- BBC: https://www.nao.org.uk/wp-content/uploads/2015/01/BBC-Digital-Media-Initiative-summary.pdf
- FBI: https://spectrum.ieee.org/fbis-sentinel-project-in-bad-shape-as-ig-claims-or-now-okay-as-fbi-management-claims
- Figma: https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/
- Segment: https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices/
- RudderStack: https://www.rudderstack.com/blog/why-rudderstack-used-postgres-over-apache-kafka-for-streaming-engine
  and https://www.rudderstack.com/blog/scaling-postgres-queue/
- 37signals: https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd
  and https://datacenterdynamics.com/en/news/37signals-claims-it-saved-almost-2m-last-year-from-cloud-repatriation
- Digg: https://lethain.com/digg-v4/
