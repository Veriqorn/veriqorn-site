# Repository Indexing

Index your source code so that failure analysis and the MCP tools can find the relevant lines.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## Allow local directories

To index a directory of the server host, mount it read-only into the `server` service and name it in `LOCAL_REPOSITORY_ROOTS`. For Git repositories over HTTPS, see [Multi-Source Repositories](./ai-multi-source-repositories.md).

## Register repositories

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisRepositories \
  -H "Content-Type: application/json" \
  -d '{"value":[{"id":"app","sourceType":"local","localPath":"/sources/app","excludeDirs":["fixtures"]}]}'
```

Add `?projectId=<id>` to set the repositories of one project. `includeExtensions` and `excludeDirs` narrow the files.

## Run indexing

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/index-jobs \
  -H "Content-Type: application/json" -d '{}'

curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/index-jobs
curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/index-catalog
```

The body accepts `projectId` and `repositoryIds`.

## What is indexed

Files named in `.gitignore` and files whose names suggest secrets are never indexed. Files of 1 MB or more are skipped, and there are limits on the number of files and the amount of text.

## Search

Administrators can search the index of the `default` project:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/evidence-searches \
  -H "Content-Type: application/json" \
  -d '{"query":"timeout while uploading results","topK":5}'
```

The search matches identifiers and words, prefers definitions and stack trace frames, and tolerates typing mistakes. It does not use embeddings or a vector database.
