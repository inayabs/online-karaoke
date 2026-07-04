# Coding Conventions

## Naming Conventions

- Use `PascalCase` for components, classes, services, repositories, resources, and enums.
- Use `camelCase` for variables, functions, hooks, and object properties in JavaScript or TypeScript.
- Use `snake_case` only where framework conventions require it, such as some backend configuration or database-related artifacts.
- Keep route and page names descriptive and aligned with user-facing features.

## Folder Structure

- Keep frontend code in `ikaraoke-ui/app/` and backend code in `ikaraoke-api/app/`.
- Keep route definitions in the backend `routes/` directory.
- Keep tests under `ikaraoke-api/tests/` in `Unit` and `Feature` as appropriate.
- Keep documentation in `docs/` and keep it ordered numerically.
- Prefer feature-oriented grouping when the codebase grows, but do not create unnecessary nesting.

## File Organization

- One primary concern per file whenever practical.
- Keep route, page, and layout files thin.
- Move shared logic into focused modules instead of duplicating it across screens or controllers.
- Keep file names consistent with the exported responsibility of the file.
- Avoid large “miscellaneous” utility files; split by concern when helpers grow.

## Import Conventions

- Use explicit imports instead of broad wildcard imports.
- Group imports by origin: framework, third-party, then local.
- Keep import order consistent within a file.
- Prefer clear relative imports inside a feature boundary; use aliases only if the project standardizes them later.
- Remove unused imports quickly to keep files readable.

## Component Conventions

- Keep components small, focused, and reusable.
- Prefer composition over deeply nested conditionals.
- Use server-rendered components by default in the frontend, and client components only when interactivity requires them.
- Name components after what they represent, not how they are implemented.
- Keep component props minimal and explicit.

## Service Conventions

- Services should represent a business capability or use case.
- Keep services free of HTTP concerns and UI formatting.
- Do not let services become generic dumping grounds for unrelated logic.
- Prefer one service per meaningful area of behavior over one service per model when that yields clearer boundaries.

## Repository Conventions

- Use repositories only when they add clarity or isolate persistence logic.
- Repositories should not contain business rules or presentation formatting.
- Keep repository names aligned with the domain object or persistence concern they manage.
- If repository indirection does not improve the design, keep persistence access inside the service layer.

## Constants

- Define constants for stable values that are reused in multiple places.
- Keep constants grouped by concern and named in `UPPER_SNAKE_CASE` when they represent fixed values.
- Avoid hard-coded magic values when the meaning is important or repeated.
- Do not turn short-lived local values into constants without a clear benefit.

## Enums

- Use enums for closed sets of allowed values.
- Keep enum names descriptive and domain-oriented.
- Use enums when the allowed values are stable and meaningful across the application.
- Do not use enums for values that change frequently or are better represented as configuration.

## Practical Rules

- Favor clarity over cleverness.
- Reuse existing patterns before introducing new ones.
- Keep naming consistent across frontend, backend, tests, and docs.
- When a new convention is introduced, apply it consistently within the relevant area of the codebase.
