# Автоматическая переиндексация

Поддерживайте индекс проекта `default` в актуальном состоянии по интервалу или через вебхуки.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Настройка

```bash
curl -b veriqorn.cookies -X PUT http://localhost:8080/api/v1/ai/auto-index/config \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"mode":"poll","pollIntervalMinutes":15}'
```

| Поле | По умолчанию | Описание |
|------|--------------|----------|
| `enabled` | `false` | Включает автоматическую индексацию |
| `mode` | `webhook` | `webhook`, `poll` или `both` |
| `pollIntervalMinutes` | `5` | Интервал опроса |
| `watchLocalSources` | `true` | Переиндексировать после изменения локальной директории |
| `watchIntervalMinutes` | `1` | Как часто проверять локальные директории |

## Вебхуки

Создайте секрет для отправителя (`github`, `gitlab`, `bitbucket`, `azure-devops` или `generic`):

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/auto-index/webhook-secrets/regenerations \
  -H "Content-Type: application/json" -d '{"provider":"github"}'
```

Направьте вебхук на `https://your-server/api/v1/webhooks/<provider>`. GitLab передаёт секрет в `X-Gitlab-Token`. Все остальные отправители подписывают тело HMAC-SHA256 и передают `sha256=<hex>` в `X-Hub-Signature-256`, `X-Hub-Signature` или `X-Veriqorn-Signature`.

Любой правильно подписанный запрос запускает индексацию, о какой бы ветке он ни был, поэтому события выбирайте на стороне отправителя.

### Из CI

```bash
body='{}'
signature=$(printf '%s' "$body" | openssl dgst -sha256 -hmac "$WEBHOOK_SECRET" | sed 's/^.* //')
curl -X POST https://your-server/api/v1/webhooks/generic \
  -H "Content-Type: application/json" \
  -H "X-Veriqorn-Signature: sha256=$signature" \
  -d "$body"
```

## Статус и ручной запуск

```bash
curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/auto-index/status
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/auto-index/jobs
```
