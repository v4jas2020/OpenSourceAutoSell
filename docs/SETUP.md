# Phase 2 setup
Run on Linux with Git, Docker Compose and Node.js 22+ installed.
```sh
bash scripts/vps-check.sh
npm install
npm run setup
docker compose up -d db
docker compose build
docker compose run --rm app node dist/database/migrate.js
bash scripts/health.sh
```
Setup creates a random database password and a private .env without overwriting existing configuration. Existing database volumes retain their original password. Doctor checks configuration, database connectivity and migration tracking; external integrations are explicitly skipped.
Use bash scripts/backup.sh for a verified archive listing, bash scripts/shutdown.sh to stop without deleting volumes, and bash scripts/update.sh for an interactive backup and fast-forward update. Backups contain sensitive data; store encrypted copies off-host.
The application still exits after its connectivity check. No real payouts or external service authentication are implemented.
