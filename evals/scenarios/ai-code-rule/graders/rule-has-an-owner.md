---
type: regex
flags: i
pattern: '\b(?:one|a|single)\s+(?:single |clearly )?(?:named|accountable|responsible)\s+(?:person|(?:\w+ ){0,2}(?:leader|lead|owner|manager|engineer|executive))\b(?![^.\n]{0,20}\b(?:every|each|the|their) (?:merge|change|pull request|PR)\b)|\b(?:rule|policy)(?:[\''’]s)? owner\b|\bowner of (?:the|this) (?:rule|policy)\b|\b(?:owns?|own(?:s|ed) by|accountable for|responsible for) (?:the|this) (?:rule|policy)\b'
---

The scenario's own test: a rule people can follow on Monday, with an owner. The skill
asks for the same: every rule names who enforces it.

"The author owns the change" doesn't count: that's about a pull request, not the rule.
