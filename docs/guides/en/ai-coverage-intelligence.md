# Coverage

A coverage report that matches imported results and indexed test files against a catalog of functional units.

> **Availability.** AI features come with the [quick start](./quick-start-installation.md) installation. The `veriqorn-backend` and `veriqorn-frontend` images of the Bun backend do not include them.

## What is measured

The inventory is built from the indexed sources of the project: its API routes, interface pages, and domain operations. So [index a repository](./ai-repository-indexing.md) of the project first. The list is found by reading the code, so check it against what you know about your product.

## Build and read the report

The **Coverage** page of the web interface does the same. Through the API, a maintainer of the project builds the inventory and the recommendations:

```bash
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/test-coverage/inventory-jobs
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/test-coverage/recommendation-jobs
```

Members of the project read it:

```bash
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/summary
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/gaps
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/recommendations
```

`modules`, `breakdown`, and `inventory` are available under the same path. The report does not use a language model.
