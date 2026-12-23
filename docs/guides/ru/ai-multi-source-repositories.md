# Несколько источников репозиториев

Один индекс может объединять локальные директории и Git-репозитории по HTTPS.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Удалённые репозитории

Добавьте Git-хост в `OUTBOUND_ALLOWED_HOSTS`. Сервер читает один коммит по HTTPS и не записывает клон на диск.

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisRepositories \
  -H "Content-Type: application/json" \
  -d '{"value":[
    {"id":"app","sourceType":"local","localPath":"/sources/app"},
    {"id":"tests","sourceType":"github","url":"https://github.com/acme/tests.git","branch":"main","authType":"token","authToken":"YOUR_TOKEN"}
  ]}'
```

| Поле | Описание |
|------|----------|
| `sourceType` | `local`, `github`, `gitlab`, `bitbucket`, `azure-devops` или `network` |
| `url` | HTTPS-адрес клонирования удалённого репозитория |
| `localPath` | Директория внутри `LOCAL_REPOSITORY_ROOTS` |
| `branch` | Ветка для чтения |
| `authType` | `token` с `authToken` или `basic` с `authUsername` и `authPassword` |

Учётные данные хранятся зашифрованными и не возвращаются. Значение заменяет весь список; запись, сохранённая без учётных данных, оставляет прежние, пока адрес не меняется.

## Проверьте репозиторий

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/repositories/test-connections \
  -H "Content-Type: application/json" \
  -d '{"sourceType":"github","url":"https://github.com/acme/tests.git","branch":"main"}'
```

Затем запустите [задание индексации](./ai-repository-indexing.md).
