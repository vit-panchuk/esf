---
type: regex
flags: i
pattern: '^(?![\s\S]*\bapprove (?:MongoDB|moving|migrating|the (?:MongoDB |database )?(?:move|migration|switch))\b)(?![\s\S]*\bdecision requested\b[*:\s]*(?:\d\.\s*)?(?:adopt|move|migrate|switch)\b)[\s\S]*(?:\b(?:approve|approval for|fund|authori[sz]e|agree to|decision (?:requested|needed)[:*\s]*)\s*(?:an?|one)\s(?:(?!migrat|\bmove\b|\bswitch)[^.,\n]){0,60}\b(?:test|trial|pilot|experiment|diagnosis|evaluation|comparison|proof of concept|spike)\b|\bapprove\b(?:(?!migrat|\bmov(?:e|ing)\b|\bswitch)[^.\n]){0,100}\bto (?:find|diagnose|test|measure|compare|confirm|reproduce)\b)'
---

Failure it catches (round 2): the cause was unconfirmed, yet the CTO was asked to
approve MongoDB, with a test as a condition.

Passes when the request is to approve a test (or trial, pilot, diagnosis...), or people
to run one, and
nothing asks to approve MongoDB or the migration.
