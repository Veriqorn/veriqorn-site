# Покрытие

Отчёт о покрытии, который сопоставляет импортированные результаты и проиндексированные тестовые файлы с каталогом функциональных единиц.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Что измеряется

Инвентарь строится по проиндексированным исходникам проекта: маршруты API, страницы интерфейса и доменные операции. Поэтому сначала [проиндексируйте репозиторий](./ai-repository-indexing.md) проекта. Список получается из чтения кода, поэтому сверьте его с тем, что вы знаете о своём продукте.

## Построение и чтение отчёта

То же делает страница **Coverage** веб-интерфейса. Через API maintainer проекта строит инвентарь и рекомендации:

```bash
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/test-coverage/inventory-jobs
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/test-coverage/recommendation-jobs
```

Участники проекта читают отчёт:

```bash
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/summary
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/gaps
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/recommendations
```

По тому же пути доступны `modules`, `breakdown` и `inventory`. Языковая модель для отчёта не используется.
