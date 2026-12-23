# Cobertura

Un informe de cobertura que compara los resultados importados y los archivos de prueba indexados con un catálogo de unidades funcionales.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Qué se mide

El inventario se construye a partir del código indexado del proyecto: rutas de API, páginas de la interfaz y operaciones de dominio. Por eso, primero [indexe un repositorio](./ai-repository-indexing.md) del proyecto. La lista se obtiene leyendo el código, así que compárela con lo que sabe de su producto.

## Generar y leer el informe

La página **Coverage** de la interfaz web hace lo mismo. Por API, un maintainer del proyecto genera el inventario y las recomendaciones:

```bash
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/test-coverage/inventory-jobs
curl -b veriqorn.cookies -X POST \
  http://localhost:8080/api/v1/projects/default/test-coverage/recommendation-jobs
```

Los miembros del proyecto lo leen:

```bash
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/summary
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/gaps
curl -b veriqorn.cookies http://localhost:8080/api/v1/projects/default/test-coverage/recommendations
```

En la misma ruta están `modules`, `breakdown` e `inventory`. El informe no usa un modelo de lenguaje.
