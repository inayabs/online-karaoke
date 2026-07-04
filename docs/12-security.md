# Security Guidelines

## Security Goals

- Protect admin access and karaoke session control.
- Keep guest participation simple without exposing privileged actions.
- Prevent token abuse, queue manipulation, and session hijacking.
- Preserve user trust by handling authentication, validation, and logging consistently.

## Role-Based Access Control

- Only two roles exist: **Admin** and **Guest User**.
- Admins can manage the dashboard, queue, playback, and user song tokens.
- Guests can join a session, choose or receive a display name, and add songs within their token limits.
- Every privileged action must be checked against the caller’s role and the current session state.
- Never infer admin access from guest participation or from a shared session link.

## Admin Authentication

- Admin sign-in must be required before any admin-only action.
- Treat admin sessions as high-trust and keep them short-lived enough to reduce exposure.
- Require re-authentication after logout, session expiry, or suspicious state changes.
- Do not expose admin controls until the authenticated role is confirmed.

## Google OAuth Security

- Use Google OAuth only for admin identity.
- Validate the returned identity before granting admin privileges.
- Restrict accepted sign-ins to approved admin accounts or an approved allowlist.
- Keep OAuth credentials secret and rotate them if exposure is suspected.
- Never hardcode OAuth secrets or place them in source control.

## Guest Session Security

- Guest access is session-scoped, not account-scoped.
- Guests should only access the specific session they joined.
- Guests must not be able to escalate to admin privileges from the guest flow.
- Guest identities should remain limited to the current karaoke session.
- Reject guest actions when the session is inactive, invalid, or no longer associated with the user.

## QR Code Security

- Treat QR codes as session entry points, not as reusable credentials.
- QR codes should be time- or session-bound where practical.
- Expired or rotated QR codes must not allow access to previous sessions.
- Do not encode sensitive secrets in QR codes.
- A QR code should only grant the minimum entry required for the guest flow.

## Token System Security

- Guests receive 10 free song tokens by default unless the admin changes them.
- Token counts must never become negative.
- Token adjustments made by admins should be explicit and traceable.
- Prevent guests from self-assigning additional tokens.
- Token use must be validated before a song request is accepted.

## API Security

- Require authentication for protected actions.
- Keep authorization checks on the server for every sensitive request.
- Return only the data required by the client.
- Do not rely on the frontend to enforce security rules.
- Reject malformed, unauthorized, or inconsistent requests consistently.

## Rate Limiting

- Apply rate limits to authentication, guest join, token-affecting, and queue-affecting actions.
- Use stricter limits for abusive or high-impact actions.
- Make rate-limit responses predictable so clients can recover gracefully.
- Tune limits to protect live session availability without blocking normal usage.

## Input Validation

- Validate all input before processing it.
- Enforce length, format, and allowed-value checks on every public input.
- Validate display names, token adjustments, queue requests, and session-scoped identifiers.
- Never trust client-provided identifiers, counts, or role claims.

## XSS Prevention

- Treat all user-provided text as untrusted.
- Escape or sanitize content before rendering it in the UI.
- Avoid inserting raw HTML from user input.
- Keep display names, song titles, and queue messages safe for rendering in public session views.

## CSRF and CORS Rules

- Protect state-changing browser requests against CSRF where applicable.
- Restrict cross-origin access to known frontend origins.
- Do not allow wildcard access to sensitive browser-facing resources in production.
- Keep cookie, origin, and credential behavior aligned with the actual frontend-backend deployment model.

## PWA Security

- Treat the installed app as a convenience layer, not a trust boundary.
- Do not store secrets in the client app shell or service worker assets.
- Keep the offline experience limited to safe, non-sensitive behavior.
- Ensure cached content does not expose stale privileged state longer than acceptable.

## Environment Variables

- Store secrets only in environment configuration, never in source control.
- Treat values such as app keys, OAuth credentials, session secrets, and backend URLs as sensitive.
- Use separate values for development, staging, and production.
- Review environment variables before deployment and after any credential rotation.

## Logging and Audit Trail

- Log authentication events, admin actions, and token adjustments.
- Keep logs useful for investigation without exposing secrets or personal data unnecessarily.
- Record enough context to understand who did what and when.
- Avoid logging access tokens, secrets, or full sensitive payloads.

## Abuse Prevention

- Watch for repeated join attempts, repeated queue abuse, and repeated token manipulation.
- Limit high-frequency actions that can disrupt live sessions.
- Prefer server-side guardrails over client-side warnings alone.
- Make it difficult to spam the queue, bypass token rules, or repeatedly probe protected flows.

## Production Checklist

- [ ] Admin access is restricted to approved users
- [ ] Google OAuth credentials are configured securely
- [ ] Guest access is limited to active QR-based sessions
- [ ] Token defaults and manual adjustments are enforced server-side
- [ ] Input validation is enabled for all public-facing actions
- [ ] Rate limits are in place for sensitive actions
- [ ] CSRF and CORS settings match the deployment model
- [ ] Secrets are stored only in environment variables
- [ ] Logs capture security-relevant actions without leaking secrets
- [ ] The installed PWA does not expose privileged data offline
- [ ] Security-sensitive changes are reviewed before release
