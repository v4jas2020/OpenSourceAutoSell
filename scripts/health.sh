#!/usr/bin/env bash
set -euo pipefail
docker compose run --rm app node dist/monitoring/doctor.js
