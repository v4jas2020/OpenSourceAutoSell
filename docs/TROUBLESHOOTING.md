# Troubleshooting
- npm install fails: verify Node.js 22+ and network access.
- Type checking or tests fail: run npm run typecheck and npm test; inspect the first error.
- Compose fails: run docker compose config locally (its output may contain secrets; do not share it).
- Database unavailable: run docker compose ps and docker compose logs db; verify hostname db inside Compose.
- App exits after successful connectivity: expected Phase 1 behavior.
- Migration fails: verify connectivity and migration history; do not retry raw SQL against an existing schema.
No Discord, Minecraft or blockchain diagnostics exist yet.
