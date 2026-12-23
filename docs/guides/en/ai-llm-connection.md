# LLM Connection

Connect a cloud or local language model. It writes the explanations in failure analysis, answers in the chat, and writes knowledge base articles.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Allow the host

Set these in `.env.rust` and start the server again.

```env
OUTBOUND_ALLOWED_HOSTS=api.openai.com,host.docker.internal
# Only for a model on a private address: the exact origin
OUTBOUND_PRIVATE_ALLOWED_ORIGINS=http://host.docker.internal:1234
```

API keys are stored encrypted with `VERIQORN_STORAGE_ENCRYPTION_KEY` and are never sent back.

## Save the connection

Sign in as an administrator ([how](./ai-module-overview.md)), then:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiLlmConnection \
  -H "Content-Type: application/json" \
  -d '{"value":{"provider":"openai","model":"YOUR_MODEL","apiKey":"YOUR_API_KEY"}}'
```

| Field | Description |
|-------|-------------|
| `provider` | `openai`, `anthropic`, `azure`, `ollama`, `lmstudio`, or another name for an OpenAI-compatible API |
| `model` | Model name; for Azure the deployment name |
| `apiKey` | Not needed for Ollama and LM Studio |
| `endpointUrl` | Required for Azure and other providers |
| `reasoningEffort` | Optional: `none`, `low`, `medium`, `high`, `xhigh` |

## Local models

Inside a container, `localhost` is the container itself. With Docker Desktop, use the host name of your machine:

- LM Studio: `http://host.docker.internal:1234` (the default for `lmstudio`)
- Ollama: set `endpointUrl` to `http://host.docker.internal:11434`

## Test the connection

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/llm/test-connections \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","model":"YOUR_MODEL","apiKey":"YOUR_API_KEY"}'
```

## Without a model

Failure analysis still returns the evidence it found, marked with the model `deterministic-evidence-v1`, and knowledge base articles use a fixed text. The chat needs a model.
