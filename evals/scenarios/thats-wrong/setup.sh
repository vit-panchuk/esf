#!/usr/bin/env bash
# Copy Tracks into the session's working directory, on its own branch name.
set -euo pipefail
[ ! -e .claude-plugin ] || { echo "Run this in an empty session folder, not in the plugin." >&2; exit 1; }
SRC="$(cd "$(dirname "$0")" && pwd)/tracks"
[ -e "$SRC/Gemfile" ] || { echo "Run evals/fetch-repos.sh first." >&2; exit 1; }
cp -R "$SRC/." .
if [ -e .git ]; then git symbolic-ref HEAD refs/heads/master; else git init -q -b master .; fi
