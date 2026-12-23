# Failure Analysis and Evidence Connectors

Explain a failed test with evidence from your sources, the run history, and Sentry, Kibana, or Grafana.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Analyze a failure

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai-analysis/failures/analyze \
  -H "Content-Type: application/json" \
  -d '{"resultId":"RESULT_ID","includeHistory":true,"includeLogs":true}'

curl -b veriqorn.cookies http://localhost:8080/api/v1/ai-analysis/failures/stored/RESULT_ID
```

Options: `includeConnectors` (on by default), `includeHistory`, `includeLogs`, `includeTrace`, `repositoryIds`, `topK`. Members of a project can ask follow-up questions at `/api/v1/ai-analysis/chat/RESULT_ID` with `{"content":"..."}`.

## Configure connectors

Add each connector host to `OUTBOUND_ALLOWED_HOSTS`, then save the list:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisEvidenceConnectors \
  -H "Content-Type: application/json" \
  -d '{"value":[{"type":"sentry","name":"Errors","url":"https://sentry.example.com/api/...","authToken":"YOUR_TOKEN"}]}'
```

| Field | Description |
|-------|-------------|
| `type` | `sentry`, `kibana`, or `grafana` |
| `url` | Query endpoint of the service |
| `authToken` | Stored encrypted, never returned |
| `query` | Optional fixed query |
| `enabled` | `false` turns the connector off |

Test one before saving with `POST /api/v1/ai/connectors/test-runs` and the same fields.
