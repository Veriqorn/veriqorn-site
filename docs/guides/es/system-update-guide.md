# Actualización de la plataforma (self-hosted)

Cómo actualizar una instalación hecha con el [inicio rápido](./quick-start-installation.md) sin perder datos. Ejecute las órdenes en `veriqorn/deploy` en una shell POSIX.

---

## Qué cambia al actualizar

Docker reemplaza los contenedores del servidor y de los dos sitios. Sus datos siguen en volúmenes de Docker:

- PostgreSQL: `veriqorn-rust-postgres-data` o el valor de `VERIQORN_POSTGRES_VOLUME`
- Almacenamiento de objetos: `veriqorn-rust-minio-data` o el valor de `VERIQORN_MINIO_VOLUME`

Los datos solo se borran si elimina los volúmenes, por ejemplo con `docker compose down -v`.

---

## Paso 1 — Copia de seguridad

```bash
mkdir -p backups
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  pg_dump -U postgres -Fc test_ops > backups/veriqorn.dump
docker compose --env-file .env.rust -f compose.rust-server.yml cp minio:/data backups/minio-data
```

Si cambió `POSTGRES_USER` o `POSTGRES_DB`, use sus valores. Guarde también una copia de `.env.rust`: sin `VERIQORN_STORAGE_ENCRYPTION_KEY` no se pueden leer las credenciales guardadas.

---

## Paso 2 — Actualizar

```bash
git pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
```

Sin `--build`, Compose conserva las imágenes antiguas. El servidor cambia el esquema de la base de datos al arrancar.

### Con imágenes publicadas

Las versiones posteriores a v0.2.40 publican imágenes. Indíquelas junto con la versión en `.env.rust`, como describe la [guía de instalación](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md), y después:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --no-build
```

---

## Paso 3 — Comprobar

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml ps
docker compose --env-file .env.rust -f compose.rust-server.yml logs server --tail 200
```

Inicie sesión y compruebe que las ejecuciones y los adjuntos siguen ahí.

No hay agente de actualizaciones, así que la interfaz web no puede instalarlas.

---

## Volver atrás

La versión nueva puede haber cambiado la base de datos, así que la versión anterior necesita la copia.

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml stop server
git checkout <commit o etiqueta anterior>
```

Las siguientes órdenes borran la base de datos actual y cargan la copia. Se pierde todo lo escrito desde la copia.

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  sh -c 'dropdb -U postgres test_ops && createdb -U postgres test_ops'
docker compose --env-file .env.rust -f compose.rust-server.yml exec -T postgres \
  pg_restore -U postgres -d test_ops < backups/veriqorn.dump
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
```

---

## Instalaciones antiguas

Una instalación con `docker-compose.yml` se migra una sola vez. Siga la [guía de instalación](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md).
