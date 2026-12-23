# Chat and Knowledge Base

Generate articles about a project from its source index, read them on the knowledge base site, and ask questions about them.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Knowledge base site

The knowledge base is a separate site with its own sign-in, `http://localhost:5174` by default; the **Knowledge Base** entry of the web interface opens it. It shows the articles of the selected project. Its **AI Chat** answers from those articles, so it needs a [connected model](./ai-llm-connection.md). A conversation is visible only to its owner.

The same through the API, with `projectId` for answers from the articles of a project:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/chat/conversations

curl -N -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/chat/conversations/1/message-streams \
  -H "Content-Type: application/json" \
  -d '{"content":"What happens after a test run is uploaded?","projectId":"default"}'
```

The answer arrives as server-sent events. Without `projectId` the model receives the conversation only.

## Knowledge base articles

A maintainer generates the articles in **Settings → Auto-Indexing**, or through the API:

```bash
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/kb/generation-jobs
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/kb/status
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/kb/articles
```

The topics come from the structure of the indexed project. With a connected model, it groups the areas of the code into topics and writes the articles; without one, the articles use a fixed text.
