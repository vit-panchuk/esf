#!/usr/bin/env bash
# Run the scenarios with and without the skill, once each, then prepare the
# replies for blind reading. Starts no new session after $20.
# Usage: evals/round.sh [other `claude plugin eval` options]
#   evals/round.sh                        every scenario
#   evals/round.sh --case quick-kafka     one scenario
set -euo pipefail
cd "$(dirname "$0")/.."
evals/fetch-repos.sh
OUT="evals/results/round-${SKILL_MODEL:+$SKILL_MODEL-}$(date +%Y-%m-%dT%H-%M-%S)"
STATUS=0
evals/run.sh --tag scenario --runs 1 -j 3 --max-cost-usd 20 --no-publish --keep-temp \
  --output-dir "$OUT" --scaffold --allow-tools WebSearch WebFetch "$@" || STATUS=$?
python3 evals/collect.py --blind "$OUT"
exit "$STATUS"
