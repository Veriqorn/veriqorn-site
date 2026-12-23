# Чат и база знаний

Генерируйте статьи о проекте по индексу его исходников, читайте их на сайте базы знаний и задавайте по ним вопросы.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Сайт базы знаний

База знаний — отдельный сайт со своим входом, по умолчанию `http://localhost:5174`; его открывает пункт **Knowledge Base** в веб-интерфейсе. Он показывает статьи выбранного проекта. **AI Chat** на нём отвечает по этим статьям, поэтому нужна [подключённая модель](./ai-llm-connection.md). Беседу видит только её владелец.

То же через API; с `projectId` ответ берётся из статей проекта:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/chat/conversations

curl -N -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/chat/conversations/1/message-streams \
  -H "Content-Type: application/json" \
  -d '{"content":"What happens after a test run is uploaded?","projectId":"default"}'
```

Ответ приходит как server-sent events. Без `projectId` модель получает только саму переписку.

## Статьи базы знаний

Maintainer проекта генерирует статьи в **Settings → Auto-Indexing** или через API:

```bash
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/kb/generation-jobs
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/kb/status
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/kb/articles
```

Темы берутся из структуры проиндексированного проекта. С подключённой моделью она объединяет части кода в темы и пишет статьи; без неё статьи заполняются фиксированным текстом.
