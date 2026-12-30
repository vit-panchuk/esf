#!/usr/bin/env bash
# Run the evals with pinned models.
# Usage: evals/run.sh [any other `claude plugin eval` options]
#   To try another model for one run: SKILL_MODEL=claude-sonnet-5-6 evals/round.sh
#
# Scores are comparable only between runs with the same pins and the same
# Claude Code version. aggregate-result.json records the models and the version,
# but not the effort. After changing a pin, run a new baseline. After changing
# the judge, also check it against the human labels again.
set -euo pipefail

SKILL_MODEL="${SKILL_MODEL:-claude-opus-5-6}"  # answers the prompts, with and without the skill
JUDGE_MODEL="claude-sonnet-5-6"  # scores the llm graders
EFFORT="medium"                  # the default for Opus 5.6, so what most users get

for arg in "$@"; do
  case "$arg" in
    --model|--model=*|--judge-model|--judge-model=*)
      echo "evals/run.sh sets $arg itself; edit the pins in the script instead." >&2
      exit 2 ;;
  esac
done

cd "$(dirname "$0")/.."
CLAUDE="${CLAUDE_BIN:-claude}"
export CLAUDE_CODE_EFFORT_LEVEL="$EFFORT"
echo "skill: $SKILL_MODEL | judge: $JUDGE_MODEL | effort: $EFFORT | $("$CLAUDE" --version)"
# Sessions can't open the skill's own companion files unless this is granted.
exec "$CLAUDE" plugin eval . "$@" --allow-tools "Read(/$PWD/skills/**)" --model "$SKILL_MODEL" --judge-model "$JUDGE_MODEL"
