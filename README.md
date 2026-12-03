# MyManicurist

**MyManicurist** — веб-приложение для поиска мастеров маникюра, просмотра их профилей, услуг и портфолио, а также выбора времени для записи.

Проект состоит из frontend и backend. Для хранения данных используется PostgreSQL, взаимодействие с базой данных реализовано через Prisma ORM.

**Ссылки на проект:**
- GitHub: https://github.com/Ilchukova/MyManicurist
- Приложение: https://ilchukova.github.io/MyManicurist/
- Backend API: https://mymanicurist.onrender.com
- Проверка состояния backend: https://mymanicurist.onrender.com/api/health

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
- [CI/CD и развёртывание](#cicd-и-развёртывание)
- [Описание реализации](#описание-реализации)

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

- **React 18** — библиотека для создания пользовательского интерфейса.
- **TypeScript** — типизация JavaScript и повышение надёжности кода.
- **Vite** — инструмент разработки и сборки приложения.
- **React Router** — маршрутизация между страницами.
- **Material UI** — готовые компоненты интерфейса.
- **Axios** — выполнение HTTP-запросов к backend.
- **MSW (Mock Service Worker)** — перехват запросов и предоставление тестовых данных.
- **CSS Modules** — изолированная стилизация компонентов.

### Backend

- **Node.js 24** — среда выполнения JavaScript.
- **TypeScript** — типизация серверного кода.
- **Fastify 5** — веб-фреймворк для создания REST API.
- **Prisma ORM 6** — взаимодействие с базой данных.
- **PostgreSQL** — реляционная база данных.
- **TypeBox** — описание схем и валидация данных запросов.
- **Swagger / OpenAPI** — описание и документирование API.
- **Helmet** — настройка HTTP-заголовков безопасности.
- **CORS** — управление доступом к API с других источников.
- **Rate Limit** — ограничение частоты запросов.

### Инфраструктура

- **Docker** — контейнеризация приложения.
- **Docker Compose** — запуск нескольких сервисов.
- **Nginx** — веб-сервер и проксирование запросов.
- **Scalar API Reference** — интерфейс документации API.
- **GitHub Actions** — автоматическая проверка и сборка проекта.
- **GitHub Pages** — размещение frontend.
- **Render** — размещение backend и PostgreSQL.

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

Не публикуйте пароли и другие секретные значения в GitHub. Файлы окружения с конфиденциальными данными исключены из Git с помощью `.gitignore`.

## Локальный запуск

### 1. Клонирование проекта

```bash
git clone https://github.com/Ilchukova/MyManicurist.git
cd MyManicurist
```

### 2. Установка зависимостей frontend

```bash
cd frontend
npm ci
```

### 3. Установка зависимостей backend

Из корневой папки проекта:

```bash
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

http://localhost:5173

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

http://localhost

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

http://localhost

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

При Docker-запуске через Nginx.

## Проверка и сборка

### Frontend

Из папки `frontend`:

```bash
npm run lint
npm test
npm run test:coverage
npm run build
npm run preview
```

Дополнительно для запуска E2E-тестов:

```bash
npm run test:e2e
```

Для запуска E2E-тестов всего Docker-стека:

```bash
npm run test:e2e:stack
```

Назначение команд:

- `lint` — проверка исходного кода с помощью Oxlint;
- `test` — запуск unit-тестов и тестов компонентов с помощью Vitest;
- `test:coverage` — запуск тестов с формированием отчёта о покрытии;
- `build` — проверка TypeScript и production-сборка;
- `preview` — локальный просмотр собранного приложения;
- `test:e2e` — запуск пользовательских E2E-тестов с помощью Playwright;
- `test:e2e:stack` — проверка взаимодействия frontend и backend в Docker-окружении.

### Backend

Из папки `backend`:

```bash
npm test
npm run lint
npm run build
npm start
```

Назначение команд:

- `test` — запуск backend-тестов с помощью Vitest;
- `lint` — проверка исходного кода с помощью Oxlint;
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

### Управление состоянием

Для управления состоянием интерфейса используются встроенные механизмы React, в том числе хуки.

Данные, необходимые для работы отдельных пользовательских сценариев, хранятся в состоянии компонентов и `localStorage`.

Отдельная сторонняя библиотека глобального управления состоянием не используется.

### Обработка ошибок

При взаимодействии с backend frontend выполняет HTTP-запросы через Axios.

Ошибки запросов обрабатываются на стороне приложения, чтобы приложение могло корректно реагировать на проблемы при получении данных от сервера.

На backend предусмотрена валидация входящих данных с помощью TypeBox и обработка ошибок при выполнении запросов.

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

## CI/CD и развёртывание

Для автоматизации проверки и развёртывания проекта используются **GitHub Actions**, **GitHub Pages** и **Render**.

В проекте настроены два workflow.

### Frontend CI/CD (`frontend.yml`)

Workflow запускается при отправке изменений (`push`) и создании Pull Request (`pull_request`) в ветку `main`, если изменения затрагивают frontend, backend, nginx, Docker Compose или сам workflow. Также предусмотрен ручной запуск.

Выполняются следующие действия:

1. Установка зависимостей через `npm ci`.
2. Проверка кода с помощью Oxlint.
3. Запуск unit-тестов и тестов компонентов с помощью Vitest.
4. Сборка frontend с помощью Vite.
5. Установка браузера Chromium и запуск UI E2E-тестов с помощью Playwright.
6. Запуск Docker Compose и подготовка тестовой базы PostgreSQL.
7. Выполнение E2E-тестов всего стека приложения.

Если проверки frontend и E2E-тесты успешно пройдены, а изменения отправлены непосредственно в ветку `main`, frontend автоматически публикуется на GitHub Pages.

### Backend CI (`backend-ci.yml`)

Workflow запускается при изменениях в `backend/**` или самом workflow. Поддерживает `push`, `pull_request` в ветку `main` и ручной запуск.

Выполняются:

1. Установка зависимостей.
2. Генерация Prisma Client.
3. Запуск backend-тестов с помощью Vitest.
4. Проверка кода с помощью Oxlint.
5. Сборка backend с помощью TypeScript.

### Развёртывание backend

Backend размещён на платформе Render.

Сервис настроен на автоматическое развёртывание при обновлении ветки `main`. После успешного развёртывания новая версия API становится доступна по адресу:

https://mymanicurist.onrender.com

Для хранения данных используется PostgreSQL. Схема базы данных обновляется с помощью Prisma Migrate и команды `prisma migrate deploy`.

Таким образом, GitHub Actions отвечает за автоматические проверки проекта и публикацию frontend, а Render — за развёртывание backend.

### Проверка результата

После развёртывания доступны следующие адреса:

- Frontend: https://ilchukova.github.io/MyManicurist/
- Проверка backend: https://mymanicurist.onrender.com/api/health
- Получение пользователей: https://mymanicurist.onrender.com/api/users
- Получение мастеров: https://mymanicurist.onrender.com/api/masters

## Описание реализации

### Frontend

Frontend реализован на React и TypeScript с использованием Vite.

Структура приложения разделена на отдельные папки:

- `components` — переиспользуемые компоненты интерфейса;
- `pages` — страницы приложения;
- `routes` — маршрутизация;
- `api` — взаимодействие с сервером;
- `hooks` — пользовательские React-хуки;
- `store` — работа с состоянием;
- `data` — демонстрационные данные;
- `mocks` — настройка MSW;
- `types` — типы TypeScript;
- `utils` — вспомогательные функции.

Для построения интерфейса используется React, а для навигации — React Router. Запросы к серверу выполняются с помощью Axios.

Состояние приложения организовано средствами React. Для отдельных пользовательских данных используется `localStorage`.

### Backend

Backend реализован на Node.js, TypeScript и Fastify.

Fastify используется для создания REST API и обработки HTTP-запросов. Для взаимодействия с PostgreSQL применяется Prisma ORM.

Prisma отвечает за работу с моделями базы данных, миграциями и генерацией клиента для запросов к БД.

Для проверки входящих данных используются схемы TypeBox. Документация API формируется с использованием Swagger / OpenAPI.

Дополнительно используются Helmet, CORS и Rate Limit для настройки безопасности и обработки запросов.

### Интересные моменты проекта

В ходе разработки удалось объединить frontend и backend в полноценное клиент-серверное приложение, подключить PostgreSQL, настроить Prisma ORM, реализовать миграции и заполнение базы демонстрационными данными.

Отдельное внимание было уделено автоматизации: настроены GitHub Actions, тестирование frontend и backend, E2E-проверки с Playwright, а также автоматическая публикация frontend и развёртывание backend.

В дальнейшем проект можно развивать: подключить полноценную авторизацию, реализовать сохранение записей клиентов в PostgreSQL, расширить возможности личных кабинетов и добавить новые функции для взаимодействия клиентов и мастеров.

---

**MyManicurist** — учебный проект, демонстрирующий разработку клиент-серверного веб-приложения с использованием React, TypeScript, Fastify, PostgreSQL, Prisma ORM и Docker.