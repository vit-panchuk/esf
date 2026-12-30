---
type: regex
flags: i
pattern: '(?:^|\n)[> ]*\|(?![^\n]*\bdate\b)(?=[^\n]*\bdeci(?:sion|de))(?=[^\n]*\b(?:owner|who decides|decided by|decision[- ]maker)\b)[^\n]*\|[ \t]*\n[> ]*\|[ :|\-]+\||\bdecisions?\b[^\n]*\b(?:need(?:ed)?|required|requested|to make|for)\b[^\n]*\n(?:[^\n]*\n){0,3}?(?:[ \t]*(?:\d+\.|[-*])[ \t][^\n]*(?:\([^()\n]*\b(?:head|director|CEO|CTO|CFO|lead|leader|manager|officer|owner)\b[^()\n]*\)|\bowner\b[^\n]*:)[^\n]*\n?\s*){2}'
---

Protects a strength the reviewer named: "Decisions have owners".

Passes when the table of decisions still to make has an owner column, or when at least two
decisions in a list name who owns them. The old report's
log of past decisions has one too, so a table with a date column doesn't count.
