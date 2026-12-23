# Automatic Re-Indexing

Keep the index of the `default` project up to date at an interval or by webhooks.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Configure

```bash
curl -b veriqorn.cookies -X PUT http://localhost:8080/api/v1/ai/auto-index/config \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"mode":"poll","pollIntervalMinutes":15}'
```

| Field | Default | Description |
|-------|---------|-------------|
| `enabled` | `false` | Turns automatic indexing on |
| `mode` | `webhook` | `webhook`, `poll`, or `both` |
| `pollIntervalMinutes` | `5` | Interval of polling |
| `watchLocalSources` | `true` | Index again after a local directory changed |
| `watchIntervalMinutes` | `1` | How often local directories are checked |

## Webhooks

Create a secret for the sender (`github`, `gitlab`, `bitbucket`, `azure-devops`, or `generic`):

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/auto-index/webhook-secrets/regenerations \
  -H "Content-Type: application/json" -d '{"provider":"github"}'
```

Point the webhook at `https://your-server/api/v1/webhooks/<provider>`. GitLab sends the secret in `X-Gitlab-Token`. Every other sender signs the body with HMAC-SHA256 and sends `sha256=<hex>` in `X-Hub-Signature-256`, `X-Hub-Signature`, or `X-Veriqorn-Signature`.

Every correctly signed request starts an index job, whatever branch it is about, so choose the events on the sender side.

### From CI

```bash
body='{}'
signature=$(printf '%s' "$body" | openssl dgst -sha256 -hmac "$WEBHOOK_SECRET" | sed 's/^.* //')
curl -X POST https://your-server/api/v1/webhooks/generic \
  -H "Content-Type: application/json" \
  -H "X-Veriqorn-Signature: sha256=$signature" \
  -d "$body"
```

## Status and manual run

```bash
curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/auto-index/status
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/auto-index/jobs
```
