# Testing Strategy

## Unit Testing

- Use unit tests to verify small, isolated pieces of behavior.
- Focus on business rules, input handling, and edge cases that do not require full application flow.
- Keep unit tests narrow and deterministic.

## Integration Testing

- Use integration tests to verify that related parts of the system work together.
- Cover workflows that cross more than one layer of the backend or involve client-server interaction at a high level.
- Prefer integration tests when the value comes from verifying collaboration, not isolated logic.

## Feature Testing

- Use feature tests for user-visible application behavior.
- Cover the main karaoke flows that matter to admins and guests.
- Keep feature tests aligned with business requirements rather than internal implementation details.

## Manual Testing

- Manually verify the user experience before merging changes that affect visible flows.
- Check the admin and guest journeys end to end.
- Confirm that error states, loading states, and empty states are understandable.

## Browser Testing

- Test the application in a modern browser during development and before release.
- Verify routing, authentication flows, session screens, and queue interactions in the browser.
- Confirm that the UI behaves correctly when refreshing, navigating, and returning to the app.

## Mobile Testing

- Test the guest flow on a phone-sized viewport and, when possible, on a real mobile device.
- Confirm that QR entry, form input, and queue interaction remain usable on small screens.
- Check touch targets, scrolling, and keyboard behavior on mobile.

## PWA Testing

- Verify that the app remains installable as a PWA.
- Check the installed experience, launch behavior, and app-like navigation.
- Confirm that the experience still makes sense when opened from the home screen or app launcher.

## Definition of Done

Before a change is considered complete, confirm the following:

- [ ] Relevant unit tests pass
- [ ] Relevant integration tests pass
- [ ] Relevant feature tests pass
- [ ] Frontend linting passes
- [ ] Frontend production build passes when applicable
- [ ] Core flows are verified manually in the browser
- [ ] Mobile behavior is checked for guest-facing screens
- [ ] PWA behavior is checked when the change affects the app shell or install experience
- [ ] Loading, error, and empty states are reviewed
- [ ] Accessibility basics are verified
- [ ] No implementation-specific regressions are introduced
