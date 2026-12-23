# Almacenamiento Amazon S3 y MinIO

Desde v0.2.35, los administradores pueden gestionar el almacenamiento en **Settings → Storage**.

## Configurar una conexión

1. Compruebe que `VERIQORN_STORAGE_ENCRYPTION_KEY` está en `.env.rust`; se define en el [inicio rápido](./quick-start-installation.md). Guarde una copia de la clave con sus copias de seguridad, separada de la base de datos.
2. Cree un bucket privado de AWS S3 en la región deseada. Indique nombre, región, bucket, prefijo opcional, Access Key y Secret Key en la configuración. Las credenciales temporales también necesitan Session Token; su vigencia debe mantenerse manualmente.
3. Pulse **Check connection** para comprobar la escritura, lectura y eliminación de un objeto de prueba.
4. Pulse **Activate**. La aplicación repetirá la comprobación y enviará las siguientes cargas a esta conexión sin reiniciar.

Para MinIO, seleccione ese proveedor e indique la URL HTTP(S) del servidor y un bucket existente. Las credenciales guardadas se cifran y nunca se devuelven mediante la API de configuración.

Conceda permisos de lectura, escritura y eliminación bajo el prefijo elegido, incluido `.veriqorn-check/`. Las cargas multipart y los buckets cifrados con KMS necesitan permisos adicionales. Antes de usarlo en producción, compruebe archivos grandes con su política real de AWS. Las descargas y vistas previas siguen pasando por los endpoints autenticados de la aplicación; mantenga el bucket privado.

El servicio `minio` incluido ejecuta ahora [Silo](https://github.com/pgsty/silo), un fork de MinIO, porque MinIO ya no publica sus imágenes; para él se sigue eligiendo el proveedor MinIO.

## Archivos existentes

La activación afecta a nuevas cargas. Los archivos existentes conservan su conexión original y los adjuntos pequeños de texto/JSON mantienen la política de almacenamiento en la base de datos. Conserve las conexiones, credenciales y el MinIO original mientras existan archivos que los referencien. La migración automática y la renovación de credenciales de roles IAM quedan para etapas posteriores.
