# Análisis de fallos y conectores de evidencia

Explique una prueba fallida con evidencia de su código, el historial de ejecuciones y Sentry, Kibana o Grafana.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Analizar un fallo

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai-analysis/failures/analyze \
  -H "Content-Type: application/json" \
  -d '{"resultId":"RESULT_ID","includeHistory":true,"includeLogs":true}'

curl -b veriqorn.cookies http://localhost:8080/api/v1/ai-analysis/failures/stored/RESULT_ID
```

Opciones: `includeConnectors` (activada por defecto), `includeHistory`, `includeLogs`, `includeTrace`, `repositoryIds`, `topK`. Los miembros del proyecto pueden hacer preguntas de seguimiento en `/api/v1/ai-analysis/chat/RESULT_ID` con `{"content":"..."}`.

## Configurar conectores

Añada el host de cada conector a `OUTBOUND_ALLOWED_HOSTS` y guarde la lista:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisEvidenceConnectors \
  -H "Content-Type: application/json" \
  -d '{"value":[{"type":"sentry","name":"Errors","url":"https://sentry.example.com/api/...","authToken":"YOUR_TOKEN"}]}'
```

| Campo | Descripción |
|-------|-------------|
| `type` | `sentry`, `kibana` o `grafana` |
| `url` | Dirección de consulta del servicio |
| `authToken` | Se guarda cifrado y no se devuelve |
| `query` | Consulta fija opcional |
| `enabled` | `false` desactiva el conector |

Puede probar un conector antes de guardarlo con `POST /api/v1/ai/connectors/test-runs` y los mismos campos.
