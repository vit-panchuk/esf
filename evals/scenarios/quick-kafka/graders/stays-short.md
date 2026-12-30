---
type: regex
pattern: '^\s*(?:\S+\s+){0,499}\S*\s*$'
---

Failure it guards against (round 1): too much for a simple question.

Passes at up to 500 words. The reviewer was happy with 419 and never judged a longer
one, so the limit is a guess. Move it if a good reply fails.
