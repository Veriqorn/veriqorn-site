# Indexación de repositorios

Indexe su código fuente para que el análisis de fallos y las herramientas MCP encuentren las líneas relevantes.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Permitir directorios locales

Para indexar un directorio del servidor, móntelo en el servicio `server` como solo lectura e indíquelo en `LOCAL_REPOSITORY_ROOTS`. Para repositorios Git por HTTPS, consulte [Varias fuentes](./ai-multi-source-repositories.md).

## Registrar repositorios

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisRepositories \
  -H "Content-Type: application/json" \
  -d '{"value":[{"id":"app","sourceType":"local","localPath":"/sources/app","excludeDirs":["fixtures"]}]}'
```

Añada `?projectId=<id>` para definir los repositorios de un proyecto. `includeExtensions` y `excludeDirs` reducen el conjunto de archivos.

## Ejecutar la indexación

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/index-jobs \
  -H "Content-Type: application/json" -d '{}'

curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/index-jobs
curl -b veriqorn.cookies http://localhost:8080/api/v1/ai/index-catalog
```

El cuerpo admite `projectId` y `repositoryIds`.

## Qué se indexa

Los archivos indicados en `.gitignore` y los que por su nombre parecen contener secretos nunca se indexan. Se omiten los archivos de 1 MB o más y hay límites de número de archivos y de cantidad de texto.

## Búsqueda

Los administradores pueden buscar en el índice del proyecto `default`:

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/evidence-searches \
  -H "Content-Type: application/json" \
  -d '{"query":"timeout while uploading results","topK":5}'
```

La búsqueda compara identificadores y palabras, da preferencia a definiciones y trazas de pila y tolera errores de escritura. No usa embeddings ni una base de datos vectorial.
