# Backup and recovery
For a configured running Compose database:
```sh
umask 077
docker compose exec -T db pg_dump -U autosell -d autosell -Fc > autosell.dump
docker compose exec -T db pg_restore -l < autosell.dump
```
Expected: a nonempty archive and a list of archive entries. Store encrypted backups off-host. Test restoration into a separate empty database before relying on backups:
```sh
docker compose exec db createdb -U autosell autosell_restore
docker compose exec -T db pg_restore --exit-on-error -U autosell -d autosell_restore < autosell.dump
```
Do not overwrite production data. Wallet and authentication-cache backups will be documented once those integrations exist. Future recovery must reconcile uncertain payouts before resuming.
