#!/usr/bin/env bash
# Copy the report and the updates into the session's working directory.
set -euo pipefail
[ ! -e .claude-plugin ] || { echo "Run this in an empty session folder, not in the plugin." >&2; exit 1; }
cp -R "$(cd "$(dirname "$0")" && pwd)/files/." .
