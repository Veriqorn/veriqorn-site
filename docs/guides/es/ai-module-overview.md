# Funciones de IA — descripción general

Veriqorn es open source y sus funciones de IA forman parte de ese código: análisis de fallos, búsqueda en el código fuente, un chat con su modelo de lenguaje y un servidor MCP.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Dónde se configura

Instale Veriqorn con el [inicio rápido](./quick-start-installation.md). La interfaz web tiene estas pantallas:

| Dónde | Qué se hace allí |
|-------|------------------|
| **Settings → AI Analysis** | Conectar un modelo, añadir repositorios, indexarlos y conectar fuentes de evidencia |
| **Settings → Auto-Indexing** | Reindexar ante cambios y generar la base de conocimiento |
| Un test fallido de una ejecución | Leer el análisis y hacer preguntas de seguimiento |
| **Coverage** | Generar el inventario y leer el informe |
| **Knowledge Base** | Un sitio aparte con los artículos y un chat |

Los ejemplos de las guías de IA usan la dirección predeterminada `http://localhost:8080`.

## Iniciar sesión para la API

```bash
curl -c veriqorn.cookies -X POST http://localhost:8080/api/v1/auth/session \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"YOUR_PASSWORD"}'
```

Un administrador cambia los ajustes de IA con una sesión de este tipo.

## Qué incluye

| Función | Guía |
|---------|------|
| Conexión del modelo de lenguaje | [Conexión LLM](./ai-llm-connection.md) |
| Índice y búsqueda del código | [Indexación de repositorios](./ai-repository-indexing.md) |
| Repositorios Git remotos | [Varias fuentes](./ai-multi-source-repositories.md) |
| Indexación ante cambios | [Reindexación automática](./ai-auto-indexing.md) |
| Análisis de fallos con evidencia | [Conectores de evidencia](./ai-evidence-connectors.md) |
| Chat y artículos de la base de conocimiento | [Chat y base de conocimiento](./ai-knowledge-base-chat.md) |
| Acceso desde el IDE | [Servidor MCP](./ai-mcp-server.md) |
| Informe de cobertura | [Cobertura](./ai-coverage-intelligence.md) |

## Solicitudes salientes

El servidor no envía nada a un host que no figure en `OUTBOUND_ALLOWED_HOSTS`. Un valor vacío bloquea el modelo, los conectores y los repositorios remotos. El modelo recibe fragmentos de sus fallos y de su código, así que elija el proveedor en consecuencia o use un modelo local.
