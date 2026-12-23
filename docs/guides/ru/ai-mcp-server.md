# MCP-сервер для IDE

Запрашивайте проиндексированный код проекта из MCP-клиента.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Что нужно

- [Проиндексированный репозиторий](./ai-repository-indexing.md)
- [Подключённая модель](./ai-llm-connection.md) для `ask_about_code`
- API-ключ: **Settings → API Keys** в веб-интерфейсе. Ключ показывается один раз.

## Подключение

Сервер использует транспорт MCP HTTP+SSE.

```json
{
  "mcpServers": {
    "veriqorn": {
      "url": "https://veriqorn.example.com/api/v1/mcp/sse?projectId=default",
      "headers": { "Authorization": "Bearer qarp_your_api_key" }
    }
  }
}
```

Точный формат конфигурации зависит от MCP-клиента.

## Инструменты

| Инструмент | Входные данные |
|------------|----------------|
| `search_code` | `query`, необязательно `topK` |
| `ask_about_code` | `question` |
| `get_file_context` | `filePath`, необязательно `symbol` |
| `list_indexed_files` | необязательно `prefix` |

## Доступ

Учётной записи ключа нужен доступ к проекту. Роль `kb_viewer` не может пользоваться MCP. Открывайте сервер только по HTTPS.
