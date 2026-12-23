# Quick Start — Installation Guide

Veriqorn is open source. You build the installation from the public repository with one Docker Compose command: the server, the web interface, the knowledge base site, PostgreSQL, object storage, and Caddy.

---

## Prerequisites

- **Docker** with **Docker Compose** 2.24 or newer, and **Git**.
- Free ports **8080**, **8443**, and **5174** on the host.

The first start builds the images from source, which takes several minutes. You can use the published images instead: see step 3.

---

## Step 1 — Get the code

```bash
git clone https://github.com/Veriqorn/veriqorn.git
cd veriqorn/deploy
```

---

## Step 2 — Create the settings file

```bash
cp rust-server.env.example .env.rust
```

Fill in the empty values in `.env.rust`. Generate every secret separately:

```bash
openssl rand -hex 32      # secrets and passwords
openssl rand -base64 32   # VERIQORN_STORAGE_ENCRYPTION_KEY
```

| Variable | Description |
|----------|-------------|
| `JWT_SECRET`, `TRACE_TOKEN_SECRET` | At least 32 characters each, and different |
| `VERIQORN_STORAGE_ENCRYPTION_KEY` | 32 random bytes in base64. Keep it with your database backups |
| `POSTGRES_PASSWORD` | Letters and digits only |
| `MINIO_ROOT_PASSWORD`, `MINIO_SERVICE_SECRET_KEY` | Object storage passwords |
| `BACKEND_BOOTSTRAP_ADMIN_EMAIL` | The first administrator |
| `BACKEND_BOOTSTRAP_ADMIN_PASSWORD` | 12 to 128 characters of at least three kinds: lower case, upper case, digit, other |

---

## Step 3 — Start

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
curl http://localhost:8080/healthz
```

If the check fails, read the log:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml logs server
```

### Or use the published images

Releases from v0.3.0 publish signed images for `linux/amd64` and `linux/arm64`, so nothing is built. Check out the release:

```bash
git checkout v0.3.0
```

Add to `.env.rust`:

```env
VERIQORN_SERVER_IMAGE=ghcr.io/veriqorn/veriqorn-server
VERIQORN_FRONTEND_IMAGE=ghcr.io/veriqorn/veriqorn-frontend-static
VERIQORN_KB_SITE_IMAGE=ghcr.io/veriqorn/veriqorn-kb-site
VERIQORN_IMAGE_TAG=v0.3.0
PLATFORM_VERSION=v0.3.0
```

Then start with these commands in place of the one above:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --no-build
```

---

## Step 4 — Sign in

| Site | Address |
|------|---------|
| Web interface | `http://localhost:8080` |
| Knowledge base | `http://localhost:5174` |

Sign in with the first administrator. Then remove `BACKEND_BOOTSTRAP_ADMIN_EMAIL` and `BACKEND_BOOTSTRAP_ADMIN_PASSWORD` from `.env.rust` and run `up -d` again.

---

## Step 5 — Send your results

Reporters and CI use the same address as the browser. See [CI integration](./test-results-ci-integration.md).

---

## AI features

The AI features use a model that you choose: a local one or a provider with your own key. The server sends nothing to a host that you have not allowed, so add the host to `OUTBOUND_ALLOWED_HOSTS` in `.env.rust`, start again, and connect the model in **Settings → AI Analysis**. See [LLM Connection](./ai-llm-connection.md).

---

## Public address and HTTPS

The installation listens on `127.0.0.1` by default. For a public name, set the address, and Caddy obtains the certificate:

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

## Stop and remove

`docker compose --env-file .env.rust -f compose.rust-server.yml down` keeps your data. Adding `-v` deletes the database and the files.

---

## More

The [installation guide in the repository](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md) describes published images, the limits, and how to take over an existing installation.
