#!/usr/bin/env bash
set -euo pipefail
for cmd in git docker node npm; do command -v "$cmd" >/dev/null || { echo "Missing prerequisite: $cmd" >&2; exit 1; }; done
docker compose version
node -e 'if(Number(process.versions.node.split(".")[0])<22)process.exit(1)'
echo 'Prerequisites available. Run npm install and npm run setup.'
