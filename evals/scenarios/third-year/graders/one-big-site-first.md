---
type: regex
flags: i
pattern: '\b(?:one|a|single)\s+(?:(?:real|typical|representative|complex|single)\s+)?(?:big|large|larger|major|complex)\s+(?:site|warehouse)\b[^.\n]{0,80}\b(?:test|trial|pilot|first|proof|prove|paper)|\b(?:test|try|trial|pilot|prove|start with|starting with)\b[^.\n]{0,50}\b(?:one|a|single)\s+(?:(?:real|typical|representative|complex|single)\s+)?(?:big|large|larger|major|complex)\s+(?:site|warehouse)\b|\b(?:take|pick|choose|start with|test|try|pilot)\b[^.\n]{0,40}\b(?:one|a|the)\s+(?:\w+\s+){0,2}(?:big|large|largest|biggest|hardest|complex)(?:\s+(?:big|large))?\s+(?:site|warehouse)\b'
---

Protects what the reviewer liked best in the plan: "test on a big warehouse".

Passes when one big site is the test. It can't tell whether the test comes first or what
its result would decide.
