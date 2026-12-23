# Servidor MCP para el IDE

Consulte el código indexado de un proyecto desde un cliente MCP.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Requisitos

- Un [repositorio indexado](./ai-repository-indexing.md)
- Un [modelo conectado](./ai-llm-connection.md) para `ask_about_code`
- Una clave de API: **Settings → API Keys** en la interfaz web. La clave se muestra una sola vez.

## Conectar

El servidor usa el transporte HTTP+SSE de MCP.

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

El formato exacto de la configuración depende de su cliente MCP.

## Herramientas

| Herramienta | Entrada |
|-------------|---------|
| `search_code` | `query`, `topK` opcional |
| `ask_about_code` | `question` |
| `get_file_context` | `filePath`, `symbol` opcional |
| `list_indexed_files` | `prefix` opcional |

## Acceso

La cuenta de la clave necesita acceso al proyecto. El rol `kb_viewer` no puede usar MCP. Publique el servidor solo por HTTPS.
