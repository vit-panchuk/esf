#!/usr/bin/env bash
# Copy Huginn into the session's working directory. `add_dirs` was tried first,
# but on Claude Code 2.1.358 the session never received the directory.
set -euo pipefail
[ ! -e .claude-plugin ] || { echo "Run this in an empty session folder, not in the plugin." >&2; exit 1; }
SRC="$(cd "$(dirname "$0")" && pwd)/huginn"
[ -e "$SRC/Gemfile" ] || { echo "Run evals/fetch-repos.sh first." >&2; exit 1; }
cp -R "$SRC/." .
# The workspace is an empty git repository on `main`. Huginn uses `master`, and
# in the first pilot the mismatch showed up in both audits as a finding.
if [ -e .git ]; then git symbolic-ref HEAD refs/heads/master; else git init -q -b master .; fi
