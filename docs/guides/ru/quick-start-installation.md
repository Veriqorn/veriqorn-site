# Быстрый старт — установка

Veriqorn — open source. Установка собирается из публичного репозитория одной командой Docker Compose: сервер, веб-интерфейс, сайт базы знаний, PostgreSQL, объектное хранилище и Caddy.

---

## Что нужно

- **Docker** с **Docker Compose** 2.24 или новее и **Git**.
- Свободные порты **8080**, **8443** и **5174**.

При первом запуске образы собираются из исходников, это занимает несколько минут. Вместо этого можно взять готовые образы: см. шаг 3.

---

## Шаг 1 — Получите код

```bash
git clone https://github.com/Veriqorn/veriqorn.git
cd veriqorn/deploy
```

---

## Шаг 2 — Создайте файл настроек

```bash
cp rust-server.env.example .env.rust
```

Заполните пустые значения в `.env.rust`. Каждый секрет генерируйте отдельно:

```bash
openssl rand -hex 32      # секреты и пароли
openssl rand -base64 32   # VERIQORN_STORAGE_ENCRYPTION_KEY
```

| Переменная | Описание |
|------------|----------|
| `JWT_SECRET`, `TRACE_TOKEN_SECRET` | Не короче 32 символов и разные |
| `VERIQORN_STORAGE_ENCRYPTION_KEY` | 32 случайных байта в base64. Храните вместе с бэкапами базы |
| `POSTGRES_PASSWORD` | Только буквы и цифры |
| `MINIO_ROOT_PASSWORD`, `MINIO_SERVICE_SECRET_KEY` | Пароли объектного хранилища |
| `BACKEND_BOOTSTRAP_ADMIN_EMAIL` | Первый администратор |
| `BACKEND_BOOTSTRAP_ADMIN_PASSWORD` | От 12 до 128 символов хотя бы трёх видов: строчные, прописные, цифры, прочие |

---

## Шаг 3 — Запустите

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --build
curl http://localhost:8080/healthz
```

Если проверка не проходит, посмотрите лог:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml logs server
```

### Или возьмите готовые образы

Начиная с v0.3.0 релизы публикуют подписанные образы для `linux/amd64` и `linux/arm64`, собирать ничего не нужно. Переключитесь на релиз:

```bash
git checkout v0.3.0
```

Добавьте в `.env.rust`:

```env
VERIQORN_SERVER_IMAGE=ghcr.io/veriqorn/veriqorn-server
VERIQORN_FRONTEND_IMAGE=ghcr.io/veriqorn/veriqorn-frontend-static
VERIQORN_KB_SITE_IMAGE=ghcr.io/veriqorn/veriqorn-kb-site
VERIQORN_IMAGE_TAG=v0.3.0
PLATFORM_VERSION=v0.3.0
```

Затем вместо команды выше выполните:

```bash
docker compose --env-file .env.rust -f compose.rust-server.yml pull
docker compose --env-file .env.rust -f compose.rust-server.yml up -d --no-build
```

---

## Шаг 4 — Войдите

| Сайт | Адрес |
|------|-------|
| Веб-интерфейс | `http://localhost:8080` |
| База знаний | `http://localhost:5174` |

Войдите под первым администратором. Затем удалите `BACKEND_BOOTSTRAP_ADMIN_EMAIL` и `BACKEND_BOOTSTRAP_ADMIN_PASSWORD` из `.env.rust` и снова выполните `up -d`.

---

## Шаг 5 — Отправьте результаты

Репортеры и CI используют тот же адрес, что и браузер. См. [интеграцию с CI](./test-results-ci-integration.md).

---

## AI-функции

AI-функции работают с моделью, которую выбираете вы: локальной или провайдером с вашим ключом. Сервер не отправляет ничего на хост, который вы не разрешили: добавьте хост в `OUTBOUND_ALLOWED_HOSTS` в `.env.rust`, перезапустите и подключите модель в **Settings → AI Analysis**. См. [подключение LLM](./ai-llm-connection.md).

---

## Публичный адрес и HTTPS

По умолчанию установка слушает только `127.0.0.1`. Для публичного имени задайте адреса, и Caddy сам получит сертификат:

```env
VERIQORN_PUBLIC_URL=https://veriqorn.example.com
VERIQORN_SITE_ADDRESS=veriqorn.example.com
NEXT_PUBLIC_KB_URL=https://kb.example.com
VERIQORN_KB_SITE_ADDRESS=kb.example.com
VERIQORN_BIND_ADDRESS=0.0.0.0
VERIQORN_HTTP_PORT=80
VERIQORN_HTTPS_PORT=443
```

---

## Остановка и удаление

`docker compose --env-file .env.rust -f compose.rust-server.yml down` сохраняет данные. С `-v` удаляются база и файлы.

---

## Дальше

В [инструкции по установке в репозитории](https://github.com/Veriqorn/veriqorn/blob/main/deploy/RUST-SERVER.md) описаны опубликованные образы, ограничения и перевод существующей установки.
