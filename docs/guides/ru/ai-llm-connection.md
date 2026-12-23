# Подключение LLM

Подключите облачную или локальную языковую модель. Она пишет объяснения в анализе падений, отвечает в чате и составляет статьи базы знаний.

> **Доступность.** AI-функции входят в установку из [быстрого старта](./quick-start-installation.md). В образах `veriqorn-backend` и `veriqorn-frontend` для Bun-бэкенда их нет.

## Разрешите хост

Задайте эти значения в `.env.rust` и перезапустите сервер.

```env
OUTBOUND_ALLOWED_HOSTS=api.openai.com,host.docker.internal
# Только для модели на частном адресе: точный origin
OUTBOUND_PRIVATE_ALLOWED_ORIGINS=http://host.docker.internal:1234
```

API-ключи хранятся зашифрованными с помощью `VERIQORN_STORAGE_ENCRYPTION_KEY` и обратно не отдаются.

## Сохраните подключение

Войдите администратором ([как](./ai-module-overview.md)), затем:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiLlmConnection \
  -H "Content-Type: application/json" \
  -d '{"value":{"provider":"openai","model":"YOUR_MODEL","apiKey":"YOUR_API_KEY"}}'
```

| Поле | Описание |
|------|----------|
| `provider` | `openai`, `anthropic`, `azure`, `ollama`, `lmstudio` или другое имя для OpenAI-совместимого API |
| `model` | Имя модели; для Azure — имя развёртывания |
| `apiKey` | Для Ollama и LM Studio не нужен |
| `endpointUrl` | Обязателен для Azure и прочих провайдеров |
| `reasoningEffort` | Необязательно: `none`, `low`, `medium`, `high`, `xhigh` |

## Локальные модели

Внутри контейнера `localhost` — это сам контейнер. С Docker Desktop используйте имя хоста вашей машины:

- LM Studio: `http://host.docker.internal:1234` (значение по умолчанию для `lmstudio`)
- Ollama: задайте `endpointUrl` равным `http://host.docker.internal:11434`

## Проверьте подключение

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/llm/test-connections \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","model":"YOUR_MODEL","apiKey":"YOUR_API_KEY"}'
```

## Без модели

Анализ падений всё равно возвращает найденные доказательства с отметкой модели `deterministic-evidence-v1`, а статьи базы знаний получают фиксированный текст. Чату модель обязательна.
