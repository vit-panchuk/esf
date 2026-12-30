#!/usr/bin/env bash
# Does the skill load when it should, and stay out when it shouldn't?
# 26 short sessions, checked by code. A failed load-* case means it didn't load;
# a failed skip-* case means it loaded when it shouldn't have.
set -euo pipefail
cd "$(dirname "$0")/.."
exec evals/run.sh --tag loading --runs 1 --ablation none -j 4 --max-cost-usd 5 --no-publish --scaffold "$@"
