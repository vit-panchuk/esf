# Engineering strategy, October to December

Northgate Cycles rents bikes by subscription. 28 engineers, one main application, 41,000
subscribers.

## Summary

Releases are slow and too often rolled back, and bookings are at the centre of it. This
quarter we do three things, in this order:

1. **Split bookings out of the main application,** so that teams can release separately.
2. **Cut release time from 55 minutes to 15.**
3. **Hire a second database specialist,** because only one person can restore the
   database today.

## Why bookings come first

We rolled back 9 releases last quarter, and 6 of them touched bookings. Bookings also
caused all 5 weekend outages. If we split it out, other teams stop waiting for it and a
bad bookings release no longer takes down the rest.

- **Cost:** two engineers for the quarter.
- **Done when:** bookings releases on its own by mid-December.
- **We'd change our mind if** rollbacks fell without the split.

## Risks

| Rank | Risk | What we're doing |
|---|---|---|
| 1 | A weekend bookings outage. Each one costs about 300 lost rentals | Priority 1 |
| 2 | Only one person can restore the database. We expect a restore to take about an hour | Priority 3 |
| 3 | Our payment provider's contract ends in March | Renew as it is. Look again in February |

## Waiting

- **Rewriting the mobile app.** It works, and nothing above depends on it.
- **Opening a second hosting region.** We have no customers who need it yet.

## Decisions

| Date | Decision | Owner |
|---|---|---|
| 2 October | Split bookings out before anything else | Head of engineering |
| 2 October | Renew the payment contract without tendering | Finance director |
