# Platform Updates (Self-hosted)

Update an installation made with the [quick start](./quick-start-installation.md) without losing data. Run the commands in `veriqorn/deploy` in a POSIX shell.

---

## What changes during an update

Docker replaces the containers of the server and of both sites. Your data stays in Docker volumes:

- PostgreSQL: `veriqorn-rust-postgres-data`, or the value of `VERIQORN_POSTGRES_VOLUME`
- Object storage: `veriqorn-rust-minio-data`, or the value of `VERIQORN_MINIO_VOLUME`

Data is removed only if you delete the volumes, for example with `docker compose down -v`.

---

## Step 1 — Back up

```bash
mkdir -p backups
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  pg_dump -U postgres -Fc test_ops > backups/veriqorn.dump
docker compose --env-file .env.rust -f compose.rust-server.yml cp minio:/data backups/minio-data
```

If you changed `POSTGRES_USER` or `POSTGRES_DB`, use your values. Keep a copy of `.env.rust` too: without `VERIQORN_STORAGE_ENCRYPTION_KEY` the saved credentials cannot be read.

---

## Step 2 — Update

```bash
git pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
```

Without `--build` Compose keeps the old images. The server changes the database schema when it starts.

### With published images

Releases after v0.2.40 publish images. Name them and the release in `.env.rust`, as the [installation guide](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md) describes, then:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --no-build
```

---

## Step 3 — Check

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml ps
docker compose --env-file .env.rust -f compose.rust-server.yml logs server --tail 200
```

Then sign in and check that launches and attachments are still there.

There is no update agent, so the web interface cannot install updates.

---

## Roll back

The new version may have changed the database, so an older version needs the backup.

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml stop server
git checkout <previous commit or tag>
```

The next commands delete the current database and load the backup. Everything written since the backup is lost.

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  sh -c 'dropdb -U postgres test_ops && createdb -U postgres test_ops'
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  pg_restore -U postgres -d test_ops < backups/veriqorn.dump
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
```

---

## Older installations

An installation that uses `docker-compose.yml` is taken over once. Follow the [installation guide](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md).
