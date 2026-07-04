# Architecture Overview

## Overall Architecture

The system is split into two cooperating applications:
- `ikaraoke-ui/`: a Next.js PWA for admins and guests.
- `ikaraoke-api/`: a Laravel REST API that owns session state and application data.

The frontend is the user-facing shell. The backend is the source of truth for karaoke sessions, guest participation, and queue state. The two apps communicate through a clean API boundary and exchange only the data needed for the current user experience.

## Frontend Architecture

The frontend is organized around the Next.js App Router in `ikaraoke-ui/app/`.
- Page and layout files define the app shell and routing.
- TypeScript enforces predictable contracts across screens.
- Tailwind CSS and shadcn/ui provide the visual system and reusable UI patterns.
- NextAuth handles admin authentication flows.
- React Query manages server state such as session status, queue state, and user-facing refreshes.

The frontend should stay thin: render state, collect user input, and delegate authoritative decisions to the backend.

## Backend Architecture

The backend lives in `ikaraoke-api/` and follows a Laravel application structure.
- `app/` contains the domain and HTTP layer.
- `routes/` defines request entry points.
- `resources/` and related framework features shape API responses.
- `tests/` captures expected behavior for core flows.

Laravel is responsible for validating requests, controlling access, coordinating karaoke session state, and serving the data the frontend needs.

## Authentication Flow

Admins authenticate through Google login, with NextAuth acting as the frontend authentication layer. After sign-in, the frontend presents admin-only capabilities and includes the authenticated context when calling the backend.

Guests do not create full accounts. They join an active session by scanning a QR code and providing a display name. Guest access is session-scoped and intentionally lightweight.

## Data Flow

1. An admin opens the PWA and signs in.
2. The frontend requests the current session state from the backend.
3. The admin starts or manages a karaoke session.
4. The frontend displays a QR code for guests.
5. A guest scans the code, enters a display name, and joins the session.
6. Guests submit song requests and the frontend refreshes the visible queue state.
7. The admin views the current queue and controls the session as it changes.

The backend remains the source of truth; the frontend reflects that truth and keeps the interface responsive.

## Real-Time Strategy

The application should use a session-state synchronization model rather than treating the UI as the source of truth.
- React Query should refresh or invalidate cached session data when user actions change state.
- The backend should publish the latest queue and session status as the authoritative view of the session.
- If push-based updates are introduced later, they should be used only to reduce latency for queue and presence updates, not to change the ownership of state.

This approach keeps the system understandable and avoids overengineering for a live event workflow.

## Folder Organization

Current repository layout:

```text
.
├── docs/
├── ikaraoke-api/
│   ├── app/
│   ├── routes/
│   ├── resources/
│   ├── database/
│   └── tests/
└── ikaraoke-ui/
    ├── app/
    ├── public/
    ├── next.config.ts
    ├── eslint.config.mjs
    └── tsconfig.json
```

The docs folder contains product and requirements notes that define the desired behavior of the system.

## Design Principles

- Keep the backend authoritative for session state.
- Keep the frontend simple, responsive, and mobile-first.
- Prefer clear user flows over complex interactions.
- Optimize for low-friction guest entry.
- Separate admin and guest concerns cleanly.
- Keep data contracts narrow and stable.
- Avoid adding infrastructure or persistence complexity unless the product requires it.
