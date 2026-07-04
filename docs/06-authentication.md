# Authentication and Authorization

## Admin Authentication

- Admin access is restricted to authenticated users.
- Admins must sign in before they can manage karaoke sessions or access admin-only controls.
- Authentication should clearly separate admin capabilities from guest participation.

## Google OAuth

- Google is the expected identity provider for admin sign-in.
- Use Google as the trusted sign-in path for admin users who need access to privileged features.
- Treat sign-in as successful only when the returned identity is allowed to act as an admin.

## NextAuth

- NextAuth is the frontend authentication layer for admin sessions.
- It should provide the authenticated session context needed by the UI to show or hide admin actions.
- The frontend must not assume access to protected actions unless the current session is authenticated and authorized.

## Guest Joining Flow

- Guests do not use the admin authentication flow.
- Guests join a live session by scanning a QR code and providing a display name.
- Guest access should be lightweight and session-specific.
- Guests should be able to participate without creating a long-term account.

## QR Code Sessions

- A QR code represents a live karaoke session entry point.
- Scanning the code should place the guest into the correct active session flow.
- QR codes should be treated as session-bound, not as permanent access credentials.
- If the session is no longer active, the QR code should not grant entry.

## Session Lifecycle

- Authentication and access are tied to the current session state.
- Admin privileges apply across active session management actions while the admin remains authenticated.
- Guest access exists only for the session they joined.
- When a session ends, guest participation in that session should no longer be treated as active access.

## Authorization Rules

- Only authenticated admins may perform admin-only actions.
- Guests may only access guest-visible session flows and guest participation features.
- A user must never be able to escalate from guest access to admin access without re-authenticating as an admin.
- Session state must be checked before allowing session-scoped actions.
- Invalid, expired, or unauthorized access should be rejected cleanly and consistently.

## Practical Rules

- Keep authentication concerns separate from session participation concerns.
- Treat authorization as a guardrail on every privileged action.
- Prefer explicit access checks over implicit assumptions about user role.
- Do not expose privileged controls to guests, even if they can view the public session entry flow.
