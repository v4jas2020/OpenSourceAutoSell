#!/usr/bin/env bash
set -euo pipefail
umask 077
mkdir -p backups
file=$(mktemp backups/autosell-XXXXXXXX.dump)
trap 'rm -f -- "$file"' EXIT
docker compose exec -T db pg_dump -U autosell -d autosell -Fc > "$file"
docker compose exec -T db pg_restore -l < "$file" >/dev/null
trap - EXIT
printf 'Backup saved: %s\n' "$file"
