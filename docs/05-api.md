# API Standards

## REST Conventions

- Use resource-oriented naming and keep the API centered on domain concepts.
- Prefer standard HTTP verbs for action intent:
  - `GET` for reads
  - `POST` for creation or action submission
  - `PUT` or `PATCH` for updates
  - `DELETE` for removal
- Keep request semantics predictable and idempotent where the operation allows it.
- Use consistent naming across resources, parameters, and payload fields.
- Keep endpoints shallow and avoid exposing unnecessary internal structure in the URL shape.

## Response Format

- Return JSON for all API responses.
- Use a consistent envelope so clients can rely on the same top-level structure.
- Include the main payload under a predictable field such as `data`.
- Include supporting metadata only when it adds value, such as pagination or request context.
- Keep responses stable and explicit rather than returning ad hoc shapes per route.

## Error Format

- Return machine-readable error responses with a consistent structure.
- Include:
  - a human-readable message
  - a machine-readable error code when useful
  - field-level details for validation failures
- Keep error messages concise and user-friendly.
- Do not expose stack traces, SQL, or internal implementation details to clients.
- Differentiate validation errors, unauthorized access, forbidden actions, missing resources, and unexpected server failures.

## Pagination

- Use pagination for list responses that can grow over time.
- Return pagination metadata alongside the current page of results.
- Keep page size bounded to protect performance and predictability.
- Preserve stable ordering when paginating so clients do not see duplicate or missing records between pages.
- Make the pagination contract easy for the frontend to consume without special-case logic.

## Filtering

- Support filtering only on fields that are meaningful to users.
- Keep filter parameters explicit and documented through the behavior of the API.
- Favor simple, composable filters over complex query expressions.
- Ignore unsupported filters safely or reject them consistently, depending on the contract for that resource.

## Sorting

- Support predictable sorting for list responses where ordering matters.
- Define a default sort order for every list resource.
- Restrict sorting to approved fields.
- Make ascending and descending behavior explicit.
- Avoid unstable sorts that change unexpectedly between requests.

## Validation Responses

- Validation failures should return a clear, structured response.
- Include field-specific messages so the frontend can show feedback next to the relevant input.
- Use the same validation style across create and update flows unless a use case requires a clear exception.
- Keep validation language focused on what the user can fix.

## Versioning Strategy

- Treat API versioning as part of the public contract.
- Prefer introducing a version only when the contract needs a breaking change.
- Keep the current version stable and avoid breaking changes within it.
- When a new major version is introduced, preserve the old version long enough for clients to migrate.
- Do not version endpoints prematurely; add versioning when the API surface is ready for external or long-lived client use.

## Practical Rules

- Keep JSON responses consistent across the API.
- Favor clear, consumer-friendly contracts over clever payload shapes.
- Return the minimum data needed for the current screen or action.
- Document new response patterns when they are introduced so frontend behavior stays predictable.
