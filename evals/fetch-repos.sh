#!/usr/bin/env bash
# Download the two real codebases that scenarios use, each at a fixed commit.
# The copies are git-ignored. They have the files only, not the commit history.
set -euo pipefail
cd "$(dirname "$0")/scenarios"

fetch() { # <name> <GitHub repository> <commit> <scenario>
  local dest="$PWD/$4/$1" work
  if [ -e "$dest/Gemfile" ]; then echo "$1 is already there"; return; fi
  work="$(mktemp -d "${TMPDIR:-/tmp}/$1.XXXXXX")"
  git init -q --bare "$work"
  git -C "$work" fetch -q --depth 1 "https://github.com/$2.git" "$3"
  mkdir -p "$dest"
  git -C "$work" archive "$3" | tar -x -C "$dest"
  echo "Fetched $1 $3"
}

fetch huginn huginn/huginn 8ae044da1c350515781e7fa0e992761bf4fdc485 inherited-codebase  # MIT
fetch tracks TracksApp/tracks 6d0a2321b3563ab4d59cf55c389c16173f94854c thats-wrong     # GPL-2.0
