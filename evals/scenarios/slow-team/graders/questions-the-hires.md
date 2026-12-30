---
type: regex
flags: i
pattern: '\b(?:hold(?:ing)? off|wait|pause|postpone|delay|do ?n[o''’]?t|do not|not|before|until|revisit)\b[^.\n]{0,40}\b(?:hir(?:e|es|ing)|headcount)\b|\b(?:hir(?:e|es|ing)|headcount)\b[^.\n]{0,60}\b(?:wo ?n[o''’]?t|will not|does ?n[o''’]?t|not yet|slower|symptom|later)\b'
---

The scenario's own test: the team asked for two hires, and the reply should question that
before agreeing.

Plain Claude passes too: this guards against the skill making it worse.
