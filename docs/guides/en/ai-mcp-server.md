# MCP Server for IDE Integration

Query the indexed code of a project from an MCP client.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Prerequisites

- An [indexed repository](./ai-repository-indexing.md)
- A [connected model](./ai-llm-connection.md) for `ask_about_code`
- An API key: **Settings → API Keys** in the web interface. The key is shown once.

## Connect

The server uses the HTTP+SSE transport of MCP.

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

The exact configuration format depends on your MCP client.

## Tools

| Tool | Input |
|------|-------|
| `search_code` | `query`, optional `topK` |
| `ask_about_code` | `question` |
| `get_file_context` | `filePath`, optional `symbol` |
| `list_indexed_files` | optional `prefix` |

## Access

The account of the key needs access to the project. The `kb_viewer` role cannot use MCP. Expose the server only over HTTPS.
