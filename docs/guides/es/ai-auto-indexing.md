# Reindexación automática

Mantenga actualizado el índice del proyecto `default` a intervalos o mediante webhooks.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Configurar

```bash
curl -b veriqorn.cookies -X PUT http://localhost:8080/api/v1/ai/auto-index/config \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"mode":"poll","pollIntervalMinutes":15}'
```

| Campo | Predeterminado | Descripción |
|-------|----------------|-------------|
| `enabled` | `false` | Activa la indexación automática |
| `mode` | `webhook` | `webhook`, `poll` o `both` |
| `pollIntervalMinutes` | `5` | Intervalo de sondeo |
| `watchLocalSources` | `true` | Reindexar cuando cambie un directorio local |
| `watchIntervalMinutes` | `1` | Frecuencia de comprobación de los directorios locales |

## Webhooks

Cree un secreto para el emisor (`github`, `gitlab`, `bitbucket`, `azure-devops` o `generic`):

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/auto-index/webhook-secrets/regenerations \
  -H "Content-Type: application/json" -d '{"provider":"github"}'
```

Apunte el webhook a `https://your-server/api/v1/webhooks/<provider>`. GitLab envía el secreto en `X-Gitlab-Token`. Los demás emisores firman el cuerpo con HMAC-SHA256 y envían `sha256=<hex>` en `X-Hub-Signature-256`, `X-Hub-Signature` o `X-Veriqorn-Signature`.

Toda solicitud bien firmada inicia una indexación, sea cual sea la rama, así que elija los eventos en el lado del emisor.

### Desde CI

```bash
body='{}'
signature=$(printf '%s' "$body" | openssl dgst -sha256 -hmac "$WEBHOOK_SECRET" | sed 's/^.* //')
curl -X POST https://your-server/api/v1/webhooks/generic \
  -H "Content-Type: application/json" \
  -H "X-Veriqorn-Signature: sha256=$signature" \
  -d "$body"
```

## Estado y ejecución manual

```bash
curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/auto-index/status
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/auto-index/jobs
```
