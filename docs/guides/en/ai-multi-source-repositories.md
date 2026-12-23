# Multi-Source Repositories

One index can combine local directories and Git repositories over HTTPS.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Remote repositories

Add the Git host to `OUTBOUND_ALLOWED_HOSTS`. The server reads one commit over HTTPS and writes no clone to disk.

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisRepositories \
  -H "Content-Type: application/json" \
  -d '{"value":[
    {"id":"app","sourceType":"local","localPath":"/sources/app"},
    {"id":"tests","sourceType":"github","url":"https://github.com/acme/tests.git","branch":"main","authType":"token","authToken":"YOUR_TOKEN"}
  ]}'
```

| Field | Description |
|-------|-------------|
| `sourceType` | `local`, `github`, `gitlab`, `bitbucket`, `azure-devops`, or `network` |
| `url` | HTTPS clone address of a remote repository |
| `localPath` | Directory inside `LOCAL_REPOSITORY_ROOTS` |
| `branch` | Branch to read |
| `authType` | `token` with `authToken`, or `basic` with `authUsername` and `authPassword` |

Credentials are stored encrypted and are not returned. The value replaces the whole list; an entry that you save without its credential keeps the stored one while its address stays the same.

## Test a repository

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/repositories/test-connections \
  -H "Content-Type: application/json" \
  -d '{"sourceType":"github","url":"https://github.com/acme/tests.git","branch":"main"}'
```

Then run an [index job](./ai-repository-indexing.md).
