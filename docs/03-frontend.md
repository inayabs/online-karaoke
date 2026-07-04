# Frontend Handbook

## Next.js Conventions

- Use the App Router in `ikaraoke-ui/app/`.
- Prefer Server Components by default. Use Client Components only for interactivity, browser APIs, authentication, or query-driven UI state.
- Keep route files focused on composition. Move reusable UI into feature-local components when a screen grows beyond a single file.
- Use `layout.tsx` for shared chrome, metadata, and global wrappers.
- Keep page content aligned to the route name and avoid deeply nested route logic unless the UX requires it.

## Component Organization

- Group components by feature or screen, not by abstract technical layer.
- Prefer small components with one responsibility.
- Keep shared primitives separate from session-specific UI.
- Name components in `PascalCase`, hooks in `useCamelCase`, and helper functions in `camelCase`.
- Reuse existing UI patterns before introducing new variations.

## State Management

- Keep local UI state local.
- Use React Query for server state, cache updates, refetching, and mutation status.
- Avoid duplicating backend state in multiple places.
- Use NextAuth session state only for authentication and identity-dependent UI.
- Prefer derived values over additional state when possible.

## Styling Conventions

- Use Tailwind CSS for layout, spacing, typography, and responsive behavior.
- Prefer shadcn/ui for common controls and interaction patterns.
- Keep styles consistent with the project’s neutral, mobile-first visual language.
- Avoid inline styles unless a browser-specific edge case requires them.
- Keep class names readable and organized by layout, then spacing, then visual treatment.

## Forms

- Keep forms short and task-focused.
- Validate input before submission and show clear feedback near the field or action.
- Disable submit actions while a request is in progress.
- Preserve user input after validation failures.
- Use simple labels, placeholders, and helper text that work well on mobile screens.

## Loading States

- Show loading states whenever content is being fetched or an action is pending.
- Distinguish between page loading, data loading, and button-level loading.
- Keep skeletons or placeholders visually close to the final layout.
- Avoid layout shifts when data arrives.

## Error Handling

- Show failures in plain language.
- Distinguish between recoverable errors and blocked actions.
- Provide a clear next step when something fails: retry, refresh, or re-authenticate.
- Keep error messaging close to the affected area instead of relying on global alerts only.

## Accessibility

- Use semantic HTML first.
- Preserve keyboard navigation and visible focus states.
- Ensure buttons, inputs, and dialogs have accessible labels.
- Maintain sufficient color contrast for text and important UI states.
- Do not rely on color alone to communicate state.

## Responsive Design

- Design mobile-first, then expand for larger screens.
- Ensure the guest journey works comfortably on a phone held vertically.
- Avoid dense layouts and tiny tap targets.
- Test key screens at common mobile and desktop widths.

## Performance Guidelines

- Minimize client-side JavaScript where a server-rendered option is sufficient.
- Load only the UI needed for the current route.
- Keep images and icons optimized and intentional.
- Avoid unnecessary re-renders and duplicated network requests.
- Use caching and refetching responsibly so live session views stay current without excessive polling.

## Working Rule

Before adding new frontend code, check whether an existing component, hook, or pattern already solves the problem. Prefer consistency over novelty.
