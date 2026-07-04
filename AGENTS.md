# AGENTS.md

## Project Overview

This repository contains a Progressive Web Application (PWA) for managing karaoke sessions.

The application has two user roles:

- Admin
- Guest User

Guests join a karaoke session by scanning a QR code, choosing a display name, and adding songs to the queue. The admin manages the queue, playback, and user tokens.

---

## Tech Stack

### Frontend

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- NextAuth
- React Query
- PWA

### Backend

- Laravel
- REST API

---

## Backend Architecture

Follow this flow whenever applicable:

Route
→ Request
→ Controller
→ Service
→ Repository (optional)
→ Resource

Guidelines:

- Keep controllers thin.
- Business logic belongs in services.
- Repositories are optional.
- Return Resources for API responses.

---

## Frontend Guidelines

- Prefer Server Components.
- Use Client Components only when necessary.
- Reuse existing components.
- Keep components small.
- Use TypeScript strictly.

---

## Coding Standards

- Follow SOLID principles.
- Write readable code.
- Avoid unnecessary abstractions.
- Reuse existing utilities before creating new ones.
- Do not introduce new libraries without approval.

---

## UI Standards

- Mobile-first
- Responsive
- Accessible
- Consistent spacing
- Use shadcn/ui whenever possible

---

## Before Implementing

Always determine:

- Does this already exist?
- Can it be reused?
- Is there an existing component?
- Is there an existing service?

---

## Development Philosophy

Implement only what is requested.

Do not assume future requirements.

Ask questions whenever requirements are unclear.

Favor consistency over cleverness.

---

## Definition of Done

Every completed feature should:

- Build successfully
- Pass linting
- Avoid TypeScript errors
- Follow project conventions
- Include loading states
- Include error handling

## Project Planning Documents

The project uses three planning documents:

- `docs/tasks.md` contains the active implementation roadmap.
- `docs/backlog.md` contains approved features waiting to be scheduled.
- `docs/ideas.md` contains brainstorming and future ideas.

When implementing features:

1. Always prioritize `tasks.md`.
2. Do not implement items from `backlog.md` unless instructed.
3. Never implement items from `ideas.md` unless they have first been moved into `tasks.md`.

If a requested feature is not present in any planning document, ask for clarification before implementing it.
