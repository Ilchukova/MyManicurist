# MyManicurist

**MyManicurist** — веб-приложение для поиска мастеров маникюра, просмотра их профилей, услуг и портфолио, а также выбора времени для записи.

Проект состоит из frontend и backend. Для хранения данных используется PostgreSQL, взаимодействие с базой данных реализовано через Prisma ORM.

## Содержание

- [Возможности](#возможности)
- [Технологический стек](#технологический-стек)
- [Структура проекта](#структура-проекта)
- [Требования](#требования)
- [Настройка окружения](#настройка-окружения)
- [Локальный запуск](#локальный-запуск)
- [Запуск через Docker](#запуск-через-docker)
- [Работа с базой данных](#работа-с-базой-данных)
- [API](#api)
- [Проверка и сборка](#проверка-и-сборка)
- [Особенности реализации](#особенности-реализации)

## Возможности

- Главная страница с информацией о сервисе.
- Каталог мастеров маникюра.
- Поиск и фильтрация мастеров по имени, району и стилю.
- Просмотр профиля мастера.
- Просмотр услуг, стоимости, портфолио и отзывов.
- Выбор услуги и доступного времени для записи.
- Демонстрационная авторизация клиентов и мастеров.
- Личный кабинет клиента.
- Кабинет мастера.
- Таблица мастеров с постраничной загрузкой данных.

## Технологический стек

### Frontend

- React 18
- TypeScript
- Vite
- React Router
- Material UI
- Axios
- MSW (Mock Service Worker)
- CSS Modules

### Backend

- Node.js 24
- TypeScript
- Fastify 5
- Prisma ORM 6
- PostgreSQL
- TypeBox
- Swagger / OpenAPI
- Helmet
- CORS
- Rate Limit

### Инфраструктура

- Docker
- Docker Compose
- Nginx
- Scalar API Reference
- GitHub Actions
- GitHub Pages

## Структура проекта

```text
my-manicurist/
├── .github/
│   └── workflows/
│       ├── backend-ci.yml
│       └── frontend.yml
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── data/
│   │   ├── generated/
│   │   ├── plugins/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── config/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── mocks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── store/
│   │   ├── types/
│   │   └── utils/
│   ├── nginx/
│   │   └── nginx.conf
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
│
├── nginx/
│   └── nginx.conf
│
├── .env
├── .gitignore
├── compose.base.yaml
├── compose.dev.yaml
└── compose.prod.yaml
```

## Требования

Для локальной разработки необходимы:

- Node.js 24.x
- npm 11.x
- PostgreSQL
- Git

Для запуска в контейнерах дополнительно необходим Docker Desktop с Docker Compose.

## Настройка окружения

В проекте используются отдельные файлы окружения.

### 1. Корневой `.env`

Используется Docker Compose для настройки PostgreSQL.

Необходимые переменные:

```env
POSTGRES_DB=имя_базы
POSTGRES_USER=пользователь
POSTGRES_PASSWORD=пароль
```

### 2. `backend/.env`

Используется backend и Prisma при локальном запуске.

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DB_NAME?schema=public"
```

Вместо `USER`, `PASSWORD` и `DB_NAME` необходимо указать свои параметры подключения к PostgreSQL.

### 3. `frontend/.env.development.local`

Для локальной работы с реальным backend:

```env
VITE_USE_MOCKS=false
VITE_API_URL=/api
```

Для разработки с тестовыми данными MSW:

```env
VITE_USE_MOCKS=true
VITE_API_URL=/api
```

В проекте уже предусмотрен файл `frontend/.env.development` с настройками MSW. Локальные файлы окружения имеют более высокий приоритет.

### 4. `frontend/.env.production`

Для production-сборки используется:

```env
VITE_API_URL=https://mymanicurist.onrender.com/api
```

Не публикуйте пароли и другие секретные значения в GitHub.

## Локальный запуск

### 1. Клонирование проекта

```bash
git clone <URL-РЕПОЗИТОРИЯ>
cd my-manicurist
```

### 2. Установка зависимостей frontend

```bash
cd frontend
npm ci
```

### 3. Установка зависимостей backend

Вернитесь в корневую папку проекта и перейдите в `backend`:

```bash
cd ..
cd backend
npm ci
```

### 4. Подготовка базы данных

Необходимо создать PostgreSQL-базу данных и настроить `DATABASE_URL` в `backend/.env`.

После этого из папки `backend` выполнить:

```bash
npm run db:generate
npm run db:deploy
npm run db:seed
```

Команды выполняют следующие действия:

- `db:generate` — генерирует Prisma Client.
- `db:deploy` — применяет миграции.
- `db:seed` — заполняет базу демонстрационными данными.

### 5. Запуск backend

Из папки `backend`:

```bash
npm run dev
```

По умолчанию сервер запускается на порту `3000`.

### 6. Запуск frontend

В отдельном терминале:

```bash
cd frontend
npm run dev
```

Frontend запускается на порту `5173`.

Открыть приложение:

```text
http://localhost:5173
```

При использовании `VITE_USE_MOCKS=false` запросы `/api` перенаправляются Vite на локальный backend `http://127.0.0.1:3000`.

## Запуск через Docker

Docker Compose позволяет запускать приложение вместе с PostgreSQL, backend, frontend и документацией API.

### Режим разработки

Из корневой папки проекта:

```bash
docker compose -f compose.base.yaml -f compose.dev.yaml up --build
```

В режиме разработки используются:

- PostgreSQL 17 Alpine;
- Fastify backend;
- React frontend с Vite;
- отдельный Nginx;
- Scalar API Reference.

Исходный код frontend и backend подключается к контейнерам через volumes.

Приложение доступно по адресу:

```text
http://localhost
```

### Production-режим

```bash
docker compose -f compose.base.yaml -f compose.prod.yaml up --build -d
```

В production:

- frontend собирается в статические файлы;
- Nginx находится внутри frontend-контейнера;
- backend запускается в production-режиме;
- PostgreSQL хранит данные в Docker volume;
- миграции Prisma применяются при запуске backend.

Приложение доступно по адресу:

```text
http://localhost
```

### Остановка контейнеров

```bash
docker compose -f compose.base.yaml -f compose.dev.yaml down
```

Для production:

```bash
docker compose -f compose.base.yaml -f compose.prod.yaml down
```

Для удаления контейнеров вместе с томами:

```bash
docker compose -f compose.base.yaml -f compose.dev.yaml down -v
```

**Внимание:** параметр `-v` удаляет Docker volumes, включая данные PostgreSQL.

## Работа с базой данных

В проекте используется PostgreSQL и Prisma ORM.

Основная схема находится в:

```text
backend/prisma/schema.prisma
```

Она содержит модели:

- `User` — пользователи;
- `Master` — мастера;
- `MasterStyleTag` — стили мастеров;
- `Service` — услуги;
- `PortfolioItem` — работы в портфолио;
- `Review` — отзывы;
- `AvailableSlot` — доступное время для записи.

Миграции хранятся в:

```text
backend/prisma/migrations/
```

Основные команды:

```bash
npm run db:generate
npm run db:deploy
npm run db:seed
```

Их необходимо выполнять из папки `backend`.

## API

Backend предоставляет REST API.

| Метод | Endpoint | Назначение |
|---|---|---|
| GET | `/api/health` | Проверка состояния сервера и БД |
| GET | `/api/users` | Получение пользователей |
| GET | `/api/masters` | Получение списка мастеров |
| GET | `/openapi.json` | OpenAPI-спецификация |

Для каталога мастеров поддерживаются параметры пагинации:

```text
/api/masters?page=1&pageSize=12
```

Документация API через Scalar доступна по адресу:

```text
http://localhost/docs/
```

При Docker-запуске адрес `/docs/` обрабатывается Nginx.

## Проверка и сборка

### Frontend

Из папки `frontend`:

```bash
npm run lint
npm run build
npm run preview
```

- `lint` — проверка исходного кода;
- `build` — проверка TypeScript и production-сборка;
- `preview` — локальный просмотр собранного приложения.

### Backend

Из папки `backend`:

```bash
npm run lint
npm run build
npm start
```

- `lint` — проверка исходного кода;
- `build` — компиляция TypeScript;
- `start` — запуск собранного backend.

## Особенности реализации

### Работа с тестовыми данными

Для frontend предусмотрен MSW. Он перехватывает HTTP-запросы и возвращает демонстрационные данные.

MSW включается только в режиме разработки при значении:

```env
VITE_USE_MOCKS=true
```

При значении `false` приложение обращается к реальному backend.

### Хранение данных

Не все функции приложения пока подключены к серверной базе данных.

- Каталог и таблица мастеров получают данные через API.
- Профили мастеров и запись на услугу используют локальные демонстрационные данные.
- Авторизация реализована в демонстрационном режиме.
- Данные пользователя сохраняются в `localStorage`.
- Записи клиента хранятся в состоянии React-приложения и не сохраняются в PostgreSQL.

Поэтому проект представляет собой учебный прототип, в котором часть функций реализована демонстрационно.

### Маршрутизация

Для навигации используется `HashRouter` из React Router.

Основные маршруты:

| Путь | Страница |
|---|---|
| `/` | Главная |
| `/auth` | Авторизация |
| `/catalog` | Каталог мастеров |
| `/masters-table` | Таблица мастеров |
| `/masters/:id` | Профиль мастера |
| `/masters/:id/book` | Запись к мастеру |
| `/account` | Кабинет клиента |
| `/master-cabinet` | Кабинет мастера |

### CI/CD

В проекте настроены GitHub Actions:

- `backend-ci.yml` — установка зависимостей, генерация Prisma Client, проверка и сборка backend.
- `frontend.yml` — установка зависимостей, проверка и сборка frontend, публикация frontend на GitHub Pages.

Workflow backend выполняет CI-проверки, но не развёртывает сервер автоматически.

---

**MyManicurist** — учебный проект, демонстрирующий разработку клиент-серверного веб-приложения с использованием React, TypeScript, Fastify, PostgreSQL, Prisma ORM и Docker.
