# i-Online Karaoke

Progressive Web Application (PWA) for karaoke session management. The frontend is a Next.js app built with TypeScript, Tailwind CSS, shadcn/ui, NextAuth, and React Query. The backend is a Laravel REST API. Admins sign in with Google, while guests join active sessions by scanning QR codes.

## Project Overview

The application is organized as two separate apps:
- `ikaraoke-ui/` handles the PWA experience, session UI, and authentication flows.
- `ikaraoke-api/` provides the Laravel backend and API layer.

This repository-level README gives the main setup and workflow. See [AGENTS.md](AGENTS.md) for contributor-specific guidance used by automated agents and humans working in this repo.

## Features

- Installable PWA experience for mobile-first karaoke use
- Google login for admin access through NextAuth
- Guest session entry via QR code
- Session-focused UI for browsing and participating in karaoke queues
- Laravel REST API backend
- React Query for client-side server-state management

## Tech Stack

**Frontend**
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- NextAuth
- React Query

**Backend**
- Laravel
- PHP 8.3
- PHPUnit
- Laravel Pint
- Vite

## Folder Structure

```text
.
├── AGENTS.md
├── ikaraoke-api/
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── public/
│   ├── resources/
│   ├── routes/
│   └── tests/
└── ikaraoke-ui/
    ├── app/
    ├── public/
    ├── next.config.ts
    ├── eslint.config.mjs
    └── tsconfig.json
```

## Getting Started

1. Install backend dependencies:
```bash
cd ikaraoke-api
composer install
```
2. Install frontend dependencies:
```bash
cd ../ikaraoke-ui
npm install
```
3. Set up environment files as described below.
4. Run the backend and frontend in separate terminals.

## Environment Setup

Use local, uncommitted environment files only.

**Backend**
- Copy `ikaraoke-api/.env.example` to `ikaraoke-api/.env`.
- Fill in the usual Laravel values such as application URL, database connection, cache/session settings, and mail settings as needed.
- Generate the app key after the `.env` file is in place:
```bash
cd ikaraoke-api
php artisan key:generate
```

**Frontend**
- Add any required local-only settings in `ikaraoke-ui/.env.local` if your NextAuth or API integration needs them.
- Do not commit secrets or environment-specific credentials.

## Running the Frontend

```bash
cd ikaraoke-ui
npm run dev
```

- Local development server: `http://localhost:3000`
- Production build:
```bash
npm run build
npm run start
```
- Lint the frontend:
```bash
npm run lint
```

## Running the Backend

For first-time setup, Laravel provides a combined setup command:
```bash
cd ikaraoke-api
composer run setup
```

For day-to-day development:
```bash
cd ikaraoke-api
composer run dev
```

Other useful commands:
```bash
composer run test
```

`composer run dev` starts the Laravel server, queue listener, and frontend asset watcher together.

## Contributing Guidelines

- Read [AGENTS.md](AGENTS.md) before making changes.
- Keep changes scoped to the relevant app unless a cross-cutting update is required.
- Do not invent API endpoints, routes, or database schema in documentation.
- Run the relevant checks before opening a pull request:
  - `cd ikaraoke-api && composer run test`
  - `cd ikaraoke-ui && npm run lint`
  - `cd ikaraoke-ui && npm run build`
- Include screenshots or short clips for UI changes when helpful.

