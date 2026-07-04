# Backend Handbook

## Layer Model

Use this flow for backend work:

`Route` → `Request` → `Controller` → `Service` → `Repository (optional)` → `Resource`

Keep each layer narrow and predictable. The backend should read like a sequence of handoffs, not a place where all concerns mix together.

## Responsibilities of Each Layer

### Route
- Defines the entry point for a request.
- Maps a request to the correct controller action.
- Should stay declarative and lightweight.

### Request
- Validates and normalizes incoming data.
- Encapsulates request-specific rules and authorization checks when needed.
- Prevents controllers from handling raw input directly.

### Controller
- Orchestrates the request flow.
- Calls the correct service method.
- Returns a response built from a resource or a simple API payload.
- Must stay thin and avoid business logic.

### Service
- Owns application behavior and business rules.
- Coordinates multiple operations that belong to one use case.
- Handles transactional work when a request affects several related changes.

### Repository
- Is optional.
- Use only when a data-access abstraction adds clarity or reduces duplication.
- Keep it focused on persistence concerns, not business rules.

### Resource
- Shapes data returned by the API.
- Keeps response formatting out of controllers and services.
- Exposes only the fields needed by the client.

## Validation

- Validate input before business logic runs.
- Prefer request-level validation for structure, required fields, and basic constraints.
- Keep domain-specific checks in services when they depend on current application state.
- Never trust client-provided data without validation.

## Error Handling

- Return clear, consistent failures.
- Convert unexpected exceptions into safe API responses.
- Use domain-specific errors for predictable business-rule violations.
- Do not leak internal implementation details in error messages.

## Transactions

- Use transactions whenever a use case updates multiple related records or must succeed atomically.
- Keep transactional work inside the service layer.
- Avoid mixing transaction boundaries into controllers or resources.
- Roll back the full operation if any critical step fails.

## API Resources

- Use resources for outward-facing API responses.
- Keep resources stable and focused on the client’s needs.
- Do not expose internal model shape unless it is intentionally part of the contract.
- Prefer explicit field selection over returning everything by default.

## Service Layer Rules

- Put business decisions in services, not controllers.
- Keep services focused on a single use case or closely related set of behaviors.
- Avoid services that are just thin wrappers around persistence calls.
- Services may coordinate validation results, transactions, and resource preparation, but should not format HTTP responses.

## Repository Usage Rules

- Use repositories only when they improve readability or isolate complex persistence logic.
- Do not create a repository for every model by default.
- Repositories should not contain business policy or presentation logic.
- If a repository adds indirection without value, keep the logic in the service instead.

## Practical Standards

- Keep controllers thin.
- Keep services explicit.
- Keep resources minimal.
- Prefer readable code over clever abstractions.
- Match the repository’s current Laravel conventions and expand the structure only when the product requires it.
