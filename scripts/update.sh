#!/usr/bin/env bash
set -euo pipefail
if [[ -n $(git status --porcelain) ]]; then echo 'Working tree is not clean; aborting.' >&2; exit 1; fi
echo 'This will back up the database, fast-forward the current branch and rebuild the image.'
read -r -p 'Continue? [y/N] ' answer
[[ "$answer" == y ]] || exit 0
bash scripts/backup.sh
git pull --ff-only
docker compose build
echo 'Image rebuilt. Review migrations and run diagnostics before starting.'
