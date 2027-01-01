# PostgreSQL
Phase 1 uses PostgreSQL 16 and migration 001. The migration runner uses a transaction, advisory lock and schema_migrations table.
Start the database after configuring POSTGRES_PASSWORD in .env:
```sh
docker compose up -d db
docker compose exec db pg_isready -U autosell -d autosell
docker compose exec -T db psql -v ON_ERROR_STOP=1 -U autosell -d autosell < migrations/001_initial.sql
docker compose exec db psql -U autosell -d autosell -c '\dt'
```
The direct SQL command above is for a fresh disposable database only and does not record migration history; do not mix it with the migration runner. For managed migrations use npm run db:migrate with DATABASE_URL pointing to an accessible PostgreSQL instance (Compose does not publish its port). Expected: the eleven application tables exist. On failure inspect docker compose logs db; do not remove persistent volumes. The schema is not yet a complete production ledger.
