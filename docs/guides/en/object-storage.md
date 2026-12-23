# Amazon S3 and MinIO storage

Starting with v0.2.35, platform administrators can manage storage under **Settings → Storage**.

## Configure a connection

1. Check that `VERIQORN_STORAGE_ENCRYPTION_KEY` is set in `.env.rust`; the [quick start](./quick-start-installation.md) sets it. Keep a copy of the key with your backups, separately from the database.
2. Create a private AWS S3 bucket in the intended region. In Storage settings enter a connection name, region, bucket, optional prefix, access key, and secret key. Temporary credentials also need a session token and must be kept valid manually.
3. Select **Check connection** to verify writing, reading, and deleting a test object.
4. Select **Activate**. The application repeats the check and directs subsequent uploads to this connection without a restart.

For MinIO, select that provider and enter its HTTP(S) server URL and an existing bucket. Saved credentials are encrypted and never returned by the settings API.

Grant object read/write/delete permissions beneath the chosen prefix, including `.veriqorn-check/`. Multipart uploads and KMS-encrypted buckets need the corresponding additional permissions. Check representative large attachments with your actual AWS policy before production use. Downloads and previews continue through authenticated application endpoints; keep the bucket private.

The bundled `minio` service now runs [Silo](https://github.com/pgsty/silo), a fork of MinIO, because MinIO no longer publishes its images; choose the MinIO provider for it as before.

## Existing files

Activation affects new uploads. Existing files keep their original connection, and small text/JSON attachments retain the database storage policy. Keep previous connections, credentials, and the original MinIO service available while they contain referenced files. Automatic migration and IAM role credential refresh are separate follow-ups.
