# Chat y base de conocimiento

Genere artículos sobre un proyecto a partir de su índice de código, léalos en el sitio de la base de conocimiento y haga preguntas sobre ellos.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Sitio de la base de conocimiento

La base de conocimiento es un sitio aparte con su propio inicio de sesión, `http://localhost:5174` por defecto; lo abre la entrada **Knowledge Base** de la interfaz web. Muestra los artículos del proyecto elegido. Su **AI Chat** responde a partir de esos artículos, por lo que necesita un [modelo conectado](./ai-llm-connection.md). Una conversación solo es visible para su propietario.

Lo mismo por API; con `projectId` la respuesta sale de los artículos del proyecto:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/chat/conversations

curl -N -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/chat/conversations/1/message-streams \
  -H "Content-Type: application/json" \
  -d '{"content":"What happens after a test run is uploaded?","projectId":"default"}'
```

La respuesta llega como server-sent events. Sin `projectId` el modelo solo recibe la conversación.

## Artículos de la base de conocimiento

Un maintainer genera los artículos en **Settings → Auto-Indexing** o por API:

```bash
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/kb/generation-jobs
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/kb/status
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/kb/articles
```

Los temas salen de la estructura del proyecto indexado. Con un modelo conectado, este agrupa las partes del código en temas y escribe los artículos; sin modelo, los artículos usan un texto fijo.
