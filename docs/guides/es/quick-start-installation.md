# Inicio rápido — instalación

Veriqorn es de código abierto. La instalación se compila desde el repositorio público con una sola orden de Docker Compose: el servidor, la interfaz web, el sitio de la base de conocimiento, PostgreSQL, el almacenamiento de objetos y Caddy.

---

## Requisitos

- **Docker** con **Docker Compose** 2.24 o posterior, y **Git**.
- Los puertos **8080**, **8443** y **5174** libres.

El primer arranque compila las imágenes desde el código y tarda varios minutos. También puede usar las imágenes publicadas: vea el paso 3.

---

## Paso 1 — Obtenga el código

```bash
git clone https://github.com/Veriqorn/veriqorn.git
cd veriqorn/deploy
```

---

## Paso 2 — Cree el archivo de ajustes

```bash
cp rust-server.env.example .env.rust
```

Complete los valores vacíos de `.env.rust`. Genere cada secreto por separado:

```bash
openssl rand -hex 32      # secretos y contraseñas
openssl rand -base64 32   # VERIQORN_STORAGE_ENCRYPTION_KEY
```

| Variable | Descripción |
|----------|-------------|
| `JWT_SECRET`, `TRACE_TOKEN_SECRET` | Al menos 32 caracteres cada uno, y distintos |
| `VERIQORN_STORAGE_ENCRYPTION_KEY` | 32 bytes aleatorios en base64. Guárdela con las copias de la base de datos |
| `POSTGRES_PASSWORD` | Solo letras y dígitos |
| `MINIO_ROOT_PASSWORD`, `MINIO_SERVICE_SECRET_KEY` | Contraseñas del almacenamiento de objetos |
| `BACKEND_BOOTSTRAP_ADMIN_EMAIL` | El primer administrador |
| `BACKEND_BOOTSTRAP_ADMIN_PASSWORD` | De 12 a 128 caracteres de al menos tres tipos: minúsculas, mayúsculas, dígitos, otros |

---

## Paso 3 — Arranque

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
curl http://localhost:8080/healthz
```

Si la comprobación falla, consulte el registro:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml logs server
```

### O use las imágenes publicadas

Desde v0.3.0 las versiones publican imágenes firmadas para `linux/amd64` y `linux/arm64`, así que no se compila nada. Cambie a la versión:

```bash
git checkout v0.3.0
```

Añada a `.env.rust`:

```env
VERIQORN_SERVER_IMAGE=ghcr.io/veriqorn/veriqorn-server
VERIQORN_FRONTEND_IMAGE=ghcr.io/veriqorn/veriqorn-frontend-static
VERIQORN_KB_SITE_IMAGE=ghcr.io/veriqorn/veriqorn-kb-site
VERIQORN_IMAGE_TAG=v0.3.0
PLATFORM_VERSION=v0.3.0
```

Después, en lugar de la orden anterior, ejecute:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --no-build
```

---

## Paso 4 — Inicie sesión

| Sitio | Dirección |
|-------|-----------|
| Interfaz web | `http://localhost:8080` |
| Base de conocimiento | `http://localhost:5174` |

Inicie sesión con el primer administrador. Después elimine `BACKEND_BOOTSTRAP_ADMIN_EMAIL` y `BACKEND_BOOTSTRAP_ADMIN_PASSWORD` de `.env.rust` y ejecute `up -d` de nuevo.

---

## Paso 5 — Envíe sus resultados

Los reporters y el CI usan la misma dirección que el navegador. Consulte la [integración con CI](./test-results-ci-integration.md).

---

## Funciones de IA

Las funciones de IA usan el modelo que usted elija: uno local o un proveedor con su clave. El servidor no envía nada a un host que no haya permitido: añada el host a `OUTBOUND_ALLOWED_HOSTS` en `.env.rust`, arranque de nuevo y conecte el modelo en **Settings → AI Analysis**. Consulte la [conexión LLM](./ai-llm-connection.md).

---

## Dirección pública y HTTPS

Por defecto la instalación solo escucha en `127.0.0.1`. Para un nombre público indique las direcciones y Caddy obtendrá el certificado:

```env
VERIQORN_PUBLIC_URL=https://veriqorn.example.com
VERIQORN_SITE_ADDRESS=veriqorn.example.com
NEXT_PUBLIC_KB_URL=https://kb.example.com
VERIQORN_KB_SITE_ADDRESS=kb.example.com
VERIQORN_BIND_ADDRESS=0.0.0.0
VERIQORN_HTTP_PORT=80
VERIQORN_HTTPS_PORT=443
```

---

## Detener y eliminar

`docker compose --env-file .env.rust -f compose.rust-server.yml down` conserva los datos. Con `-v` se borran la base de datos y los archivos.

---

## Más

La [guía de instalación del repositorio](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md) describe las imágenes publicadas, los límites y cómo migrar una instalación existente.
