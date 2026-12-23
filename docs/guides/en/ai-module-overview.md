# AI Features — Overview

Veriqorn is open source, and its AI features are part of that code: failure analysis, source code search, a chat with your language model, and an MCP server.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Where to set it up

Install Veriqorn with the [quick start](./quick-start-installation.md). The web interface has these screens:

| Where | What you do there |
|-------|-------------------|
| **Settings → AI Analysis** | Connect a model, add repositories, index them, connect evidence sources |
| **Settings → Auto-Indexing** | Re-index on changes, generate the knowledge base |
| A failed test in a launch | Read the analysis and ask follow-up questions |
| **Coverage** | Build the inventory and read the report |
| **Knowledge Base** | A separate site with the articles and a chat |

The examples in the AI guides use the default address `http://localhost:8080`.

## Sign in for the API

```bash
curl -c veriqorn.cookies -X POST http://localhost:8080/api/v1/auth/session \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"YOUR_PASSWORD"}'
```

AI settings are changed by an administrator with such a session.

## What is there

| Feature | Guide |
|---------|-------|
| Language model connection | [LLM Connection](./ai-llm-connection.md) |
| Source code index and search | [Repository Indexing](./ai-repository-indexing.md) |
| Remote Git repositories | [Multi-Source Repositories](./ai-multi-source-repositories.md) |
| Indexing on change | [Automatic Re-Indexing](./ai-auto-indexing.md) |
| Failure analysis with evidence | [Evidence Connectors](./ai-evidence-connectors.md) |
| Chat and knowledge base articles | [Chat and Knowledge Base](./ai-knowledge-base-chat.md) |
| IDE access | [MCP Server](./ai-mcp-server.md) |
| Coverage report | [Coverage](./ai-coverage-intelligence.md) |

## Outbound requests

The server sends nothing to a host that is not listed in `OUTBOUND_ALLOWED_HOSTS`. An empty value blocks the language model, the connectors, and remote repositories. The language model receives excerpts of your failures and sources, so choose the provider accordingly or run a local model.
