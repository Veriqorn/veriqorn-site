# Conexión LLM

Conecte un modelo de lenguaje en la nube o local. Redacta las explicaciones del análisis de fallos, responde en el chat y escribe los artículos de la base de conocimiento.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Permitir el host

Defina estos valores en `.env.rust` y reinicie el servidor.

```env
OUTBOUND_ALLOWED_HOSTS=api.openai.com,host.docker.internal
# Solo para un modelo en una dirección privada: el origen exacto
OUTBOUND_PRIVATE_ALLOWED_ORIGINS=http://host.docker.internal:1234
```

Las claves de API se guardan cifradas con `VERIQORN_STORAGE_ENCRYPTION_KEY` y nunca se devuelven.

## Guardar la conexión

Inicie sesión como administrador ([cómo](./ai-module-overview.md)) y ejecute:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiLlmConnection \
  -H "Content-Type: application/json" \
  -d '{"value":{"provider":"openai","model":"YOUR_MODEL","apiKey":"YOUR_API_KEY"}}'
```

| Campo | Descripción |
|-------|-------------|
| `provider` | `openai`, `anthropic`, `azure`, `ollama`, `lmstudio` u otro nombre para una API compatible con OpenAI |
| `model` | Nombre del modelo; en Azure, el nombre del despliegue |
| `apiKey` | No es necesaria para Ollama ni LM Studio |
| `endpointUrl` | Obligatoria para Azure y otros proveedores |
| `reasoningEffort` | Opcional: `none`, `low`, `medium`, `high`, `xhigh` |

## Modelos locales

Dentro de un contenedor, `localhost` es el propio contenedor. Con Docker Desktop, use el nombre de host de su equipo:

- LM Studio: `http://host.docker.internal:1234` (valor predeterminado de `lmstudio`)
- Ollama: defina `endpointUrl` como `http://host.docker.internal:11434`

## Probar la conexión

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/llm/test-connections \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","model":"YOUR_MODEL","apiKey":"YOUR_API_KEY"}'
```

## Sin modelo

El análisis de fallos sigue devolviendo la evidencia encontrada, marcada con el modelo `deterministic-evidence-v1`, y los artículos de la base de conocimiento usan un texto fijo. El chat necesita un modelo.
