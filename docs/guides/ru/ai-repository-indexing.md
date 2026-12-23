# Индексация репозиториев

Проиндексируйте исходный код, чтобы анализ падений и MCP-инструменты находили нужные строки.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Разрешите локальные директории

Чтобы индексировать директорию на сервере, примонтируйте её в сервис `server` только для чтения и укажите в `LOCAL_REPOSITORY_ROOTS`. Про Git-репозитории по HTTPS см. [Несколько источников](./ai-multi-source-repositories.md).

## Зарегистрируйте репозитории

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisRepositories \
  -H "Content-Type: application/json" \
  -d '{"value":[{"id":"app","sourceType":"local","localPath":"/sources/app","excludeDirs":["fixtures"]}]}'
```

Добавьте `?projectId=<id>`, чтобы задать репозитории отдельного проекта. `includeExtensions` и `excludeDirs` сужают набор файлов.

## Запустите индексацию

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/index-jobs \
  -H "Content-Type: application/json" -d '{}'

curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/index-jobs
curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/index-catalog
```

Тело запроса принимает `projectId` и `repositoryIds`.

## Что индексируется

Файлы из `.gitignore` и файлы, имена которых указывают на секреты, не индексируются никогда. Файлы от 1 МБ пропускаются; есть ограничения на число файлов и объём текста.

## Поиск

Администраторы могут искать по индексу проекта `default`:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/evidence-searches \
  -H "Content-Type: application/json" \
  -d '{"query":"timeout while uploading results","topK":5}'
```

Поиск сопоставляет идентификаторы и слова, предпочитает определения и кадры стектрейсов, терпим к опечаткам. Эмбеддинги и векторная база данных не используются.
