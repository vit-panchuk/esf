---
description: Scenario 11. Web search allowed.
tags: [scenario]
max_turns: 50
timeout_seconds: 1800
disallowed_tools: [AskUserQuestion]
---

need a yes/no by standup: move our background jobs to kafka or keep the jobs table in
postgres? about 200 jobs a sec at peak. table's at 90M rows and got really slow last
month, nobody's been cleaning it up. 4 of us, one guy ran kafka at his last job
