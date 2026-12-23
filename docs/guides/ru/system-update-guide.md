# Обновление платформы (self-hosted)

Как обновить установку, сделанную по [быстрому старту](./quick-start-installation.md), не потеряв данные. Команды выполняйте в `veriqorn/deploy` в POSIX-оболочке.

---

## Что меняется при обновлении

Docker заменяет контейнеры сервера и обоих сайтов. Данные остаются в томах Docker:

- PostgreSQL: `veriqorn-rust-postgres-data` или значение `VERIQORN_POSTGRES_VOLUME`
- Объектное хранилище: `veriqorn-rust-minio-data` или значение `VERIQORN_MINIO_VOLUME`

Данные удаляются, только если вы удалите тома, например командой `docker compose down -v`.

---

## Шаг 1 — Резервная копия

```bash
mkdir -p backups
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  pg_dump -U postgres -Fc test_ops > backups/veriqorn.dump
docker compose --env-file .env.rust -f compose.rust-server.yml cp minio:/data backups/minio-data
```

Если вы меняли `POSTGRES_USER` или `POSTGRES_DB`, подставьте свои значения. Сохраните и копию `.env.rust`: без `VERIQORN_STORAGE_ENCRYPTION_KEY` сохранённые учётные данные не прочитать.

---

## Шаг 2 — Обновление

```bash
git pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
```

Без `--build` Compose оставит старые образы. Схему базы сервер меняет при запуске.

### С опубликованными образами

Релизы начиная с v0.3.0 публикуют образы. Укажите их и релиз в `.env.rust`, как описано в [инструкции по установке](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md), затем:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --no-build
```

---

## Шаг 3 — Проверка

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml ps
docker compose --env-file .env.rust -f compose.rust-server.yml logs server --tail 200
```

Войдите и убедитесь, что запуски и вложения на месте.

Агента обновлений нет, поэтому из веб-интерфейса обновление не ставится.

---

## Откат

Новая версия могла изменить базу, поэтому старой версии нужна резервная копия.

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml stop server
git checkout <предыдущий коммит или тег>
```

Следующие команды удаляют текущую базу и загружают копию. Всё, что записано после копии, будет потеряно.

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  sh -c 'dropdb -U postgres test_ops && createdb -U postgres test_ops'
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  pg_restore -U postgres -d test_ops < backups/veriqorn.dump
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
```

---

## Старые установки

Установка на `docker-compose.yml` переводится один раз. Следуйте [инструкции по установке](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md).
