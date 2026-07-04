# Functional Requirements

## 1. Admin Authentication

**Description**  
Admins must be able to access the application through a secure sign-in flow.

**Actors**  
- Admin

**Preconditions**  
- The admin has a valid account permitted to access admin functions.

**Expected Behavior**  
- The system allows an authorized admin to sign in.
- Unauthorized users cannot access admin-only actions.
- Signed-in admins can begin and manage karaoke sessions.

**Edge Cases**  
- Login is denied for non-admin accounts.
- A sign-in attempt fails due to invalid or unavailable authentication.
- A signed-in admin’s session expires and they must authenticate again.

## 2. Session Creation and Lifecycle

**Description**  
Admins must be able to start and end karaoke sessions.

**Actors**  
- Admin

**Preconditions**  
- The admin is signed in.

**Expected Behavior**  
- An admin can create an active karaoke session.
- An active session remains available for guests until the admin ends it.
- Session state is clearly reflected to participants.

**Edge Cases**  
- An admin attempts to start a new session while another active session already exists.
- A session is ended while guests are still present.
- A guest tries to join after the session has ended.

## 3. QR Code Guest Entry

**Description**  
Guests must be able to join a live session by scanning a QR code.

**Actors**  
- Guest
- Admin

**Preconditions**  
- An active session exists.
- The guest has access to a device with a camera or QR scanner.

**Expected Behavior**  
- The QR code directs the guest to the correct live session entry flow.
- Guests can join without creating a full account.
- The join process is fast enough for use during a live event.

**Edge Cases**  
- The QR code is scanned after the session is no longer active.
- The QR code is unreadable or the scan fails.
- A guest scans an outdated QR code from a previous session.

## 4. Guest Identity and Join Flow

**Description**  
Guests must identify themselves with a display name before participating.

**Actors**  
- Guest

**Preconditions**  
- The guest has opened the session entry flow from a valid QR code.

**Expected Behavior**  
- The guest can enter a display name before joining.
- The guest becomes visible in the active session after joining.
- The application uses the chosen display name to distinguish guests during the session.

**Edge Cases**  
- The chosen display name is blank or invalid.
- Two guests choose the same display name.
- A guest joins multiple times from the same or different devices.

## 5. Song Queue Participation

**Description**  
Guests must be able to add songs to the session queue and follow the order of play.

**Actors**  
- Guest
- Admin

**Preconditions**  
- The guest has joined an active session.

**Expected Behavior**  
- Guests can submit songs to the session queue.
- The queue is visible to participants so they can understand what is coming next.
- The order of songs is preserved in a way that supports a shared karaoke session.

**Edge Cases**  
- A guest submits a duplicate song request.
- The queue is empty.
- A song request cannot be accepted because the session is no longer active.

## 6. Queue Management

**Description**  
Admins must be able to manage the session queue during the event.

**Actors**  
- Admin

**Preconditions**  
- The admin is signed in and an active session exists.

**Expected Behavior**  
- The admin can review incoming song requests.
- The admin can control the order and progress of the queue.
- The admin can remove or resolve queue items as needed to keep the session moving.

**Edge Cases**  
- Multiple guests submit requests at the same time.
- The queue changes while a guest is viewing it.
- A queue item becomes invalid because the session state changes.

## 7. Session Participation Visibility

**Description**  
Participants must be able to understand the current state of the session.

**Actors**  
- Guest
- Admin

**Preconditions**  
- A session is active or recently active.

**Expected Behavior**  
- Guests can tell whether they are part of the active session.
- Guests can see whether the session is ongoing, paused, or ended if those states are available.
- Admins can confirm who is currently participating.

**Edge Cases**  
- A participant loses connectivity and returns later.
- The visible session state is temporarily out of date.
- A guest refreshes or reopens the session during an active event.

## 8. Access and Recovery Handling

**Description**  
The application must handle invalid access attempts and recover gracefully from common session interruptions.

**Actors**  
- Guest
- Admin

**Preconditions**  
- None beyond the user attempting to access the app.

**Expected Behavior**  
- Users are guided away from invalid or unauthorized session states.
- The app communicates when an action cannot be completed because the session is unavailable.
- Users can return to a valid state without losing the overall session context when possible.

**Edge Cases**  
- A user opens the app with no active session available.
- A guest loses connection and returns during the same session.
- An admin leaves and returns to the app during an active session.
