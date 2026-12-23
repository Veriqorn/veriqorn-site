# Varias fuentes de repositorios

Un índice puede combinar directorios locales y repositorios Git por HTTPS.

> **Disponibilidad.** Las funciones de IA vienen con la instalación del [inicio rápido](./quick-start-installation.md). Las imágenes `veriqorn-backend` y `veriqorn-frontend` del backend en Bun no las incluyen.

## Repositorios remotos

Añada el host Git a `OUTBOUND_ALLOWED_HOSTS`. El servidor lee un commit por HTTPS y no escribe ningún clon en disco.

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/settings/aiAnalysisRepositories \
  -H "Content-Type: application/json" \
  -d '{"value":[
    {"id":"app","sourceType":"local","localPath":"/sources/app"},
    {"id":"tests","sourceType":"github","url":"https://github.com/acme/tests.git","branch":"main","authType":"token","authToken":"YOUR_TOKEN"}
  ]}'
```

| Campo | Descripción |
|-------|-------------|
| `sourceType` | `local`, `github`, `gitlab`, `bitbucket`, `azure-devops` o `network` |
| `url` | Dirección HTTPS de clonado de un repositorio remoto |
| `localPath` | Directorio dentro de `LOCAL_REPOSITORY_ROOTS` |
| `branch` | Rama que se lee |
| `authType` | `token` con `authToken`, o `basic` con `authUsername` y `authPassword` |

Las credenciales se guardan cifradas y no se devuelven. El valor sustituye toda la lista; una entrada guardada sin su credencial conserva la anterior mientras su dirección no cambie.

## Probar un repositorio

```bash
curl -b veriqorn.cookies -X POST http://localhost:8080/api/v1/ai/repositories/test-connections \
  -H "Content-Type: application/json" \
  -d '{"sourceType":"github","url":"https://github.com/acme/tests.git","branch":"main"}'
```

Después ejecute un [trabajo de indexación](./ai-repository-indexing.md).
