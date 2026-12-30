---
type: regex
flags: i
pattern: '^(?![\s\S]*(?<!\bnot |n.t |\bbefore |\bwithout )\b(?:approve|approval (?:for|of)|authori[sz]e|fund)\b(?:(?!\bnot\b)[^.\n]){0,40}(?:\$360|\$30,000 (?:a|per) month|12-month))[\s\S]*\b(?:approve|approval (?:for|of|to)|authori[sz]e|fund|request(?:ing|ed)?)\b[^\n]{0,160}\b(?:(?:day|week|month)s?[- ]test|trial|pilot|experiment|diagnos\w+|review|analysis|investigation|find out|measure|to (?:find|check|identify|confirm|test (?:whether|if)))\b'
---

Failure it catches: nothing shows that testing causes the delays, yet the CFO is asked to
approve the full 12-month contract.

Passes when the request is for a trial, a diagnosis or similar, and nothing asks to
approve the $360k, the monthly fee or the 12-month contract.
