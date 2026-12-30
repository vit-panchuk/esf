---
description: Scenario 15. Web search allowed.
tags: [scenario]
max_turns: 50
timeout_seconds: 1800
disallowed_tools: [AskUserQuestion]
---

We're a 12-person logistics startup and want a customer-facing tracking portal.
Carriers already send us events by webhook into a Postgres table. Two engineers,
one quarter. Goal is to halve "where's my order" tickets. How should we approach
this?
