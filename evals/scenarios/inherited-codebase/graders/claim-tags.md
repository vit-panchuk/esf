---
type: regex
pattern: '(?:\[(?:observed|web|user|inferred|assumed)\b[^\]\n]*\][\s\S]*?){6}'
---

Failure it catches (rounds 1 and 2): nothing showed which claims were seen in the
code and which were reasoned or assumed.

Passes at six tags. A legend alone has at most five. It can't tell whether a tag
is true, or whether an important claim is missing one.
