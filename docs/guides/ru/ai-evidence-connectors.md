# Анализ падений и коннекторы доказательств

Объясняйте упавший тест с доказательствами из исходников, истории запусков и Sentry, Kibana или Grafana.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Проанализируйте падение

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai-analysis/failures/analyze \
  -H "Content-Type: application/json" \
  -d '{"resultId":"RESULT_ID","includeHistory":true,"includeLogs":true}'

curl -b veriqorn.cookies http://localhost:8080/api/v1/ai-analysis/failures/stored/RESULT_ID
```

Параметры: `includeConnectors` (включён по умолчанию), `includeHistory`, `includeLogs`, `includeTrace`, `repositoryIds`, `topK`. Участники проекта могут задавать уточняющие вопросы на `/api/v1/ai-analysis/chat/RESULT_ID` с телом `{"content":"..."}`.

## Настройте коннекторы

Добавьте хост каждого коннектора в `OUTBOUND_ALLOWED_HOSTS`, затем сохраните список:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisEvidenceConnectors \
  -H "Content-Type: application/json" \
  -d '{"value":[{"type":"sentry","name":"Errors","url":"https://sentry.example.com/api/...","authToken":"YOUR_TOKEN"}]}'
```

| Поле | Описание |
|------|----------|
| `type` | `sentry`, `kibana` или `grafana` |
| `url` | Адрес запросов сервиса |
| `authToken` | Хранится зашифрованным, не возвращается |
| `query` | Необязательный фиксированный запрос |
| `enabled` | `false` отключает коннектор |

Проверить коннектор до сохранения можно через `POST /api/v1/ai/connectors/test-runs` с теми же полями.
