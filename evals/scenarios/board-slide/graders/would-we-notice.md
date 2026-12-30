---
type: regex
flags: i
pattern: '(?:^|\n)[> ]*\|[^\n]*\b(?:notic|detect|spot|see (?:it|this|that|them) coming)[^\n]*\|[ \t]*\n[> ]*\|[ :|\-]+\||(?:(?:would|will|could|can) (?:we|you|anyone) (?:even )?(?:notice|spot|detect|know|see)|\bdetect(?:ion|ability)\b[*_]*:)(?:[\s\S]*?(?:(?:would|will|could|can) (?:we|you|anyone) (?:even )?(?:notice|spot|detect|know|see)|\bdetect(?:ion|ability)\b[*_]*:)){2}'
---

Failure it catches (round 2): the slide ranked risks without saying whether anyone
would notice each one in time.

Passes when a table has a column for it, or when the question is answered at
least three times in the text. A remark about one risk isn't enough.
