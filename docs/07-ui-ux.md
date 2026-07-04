# UI/UX Standards

## Design Philosophy

- Design for live use on mobile devices first.
- Prioritize speed, clarity, and low-friction interaction over decorative complexity.
- Keep the experience calm and legible so guests can join quickly and admins can act without hesitation.
- Use visual hierarchy to make the current session state, queue, and primary actions immediately obvious.

## Typography

- Use a clean, modern sans-serif system for primary content.
- Reserve bold weights for headings, current status, and primary actions.
- Keep body text readable at small screen sizes.
- Avoid overly decorative or highly condensed typefaces.
- Maintain consistent line height and spacing so dense session screens stay easy to scan.

## Spacing

- Use a consistent spacing scale across screens and components.
- Favor generous vertical spacing for mobile readability.
- Group related items tightly and separate unrelated sections clearly.
- Avoid crowded layouts, especially in session and queue views.

## Components

- Prefer reusable, predictable components over one-off UI patterns.
- Use shadcn/ui as the default foundation for common controls and overlays.
- Keep components focused on a single responsibility.
- Make primary actions visually distinct from secondary actions.
- Ensure component states are designed up front: default, hover, active, disabled, loading, and error.

## Color Usage

- Use color intentionally to communicate state, not as decoration.
- Keep the palette restrained and accessible.
- Reserve strong contrast for primary actions and critical status indicators.
- Use subtle surfaces and neutral backgrounds for most layouts.
- Do not rely on color alone to communicate meaning.

## Icons

- Use icons to reinforce meaning, not replace labels when clarity matters.
- Keep icon style consistent within a screen.
- Pair icons with text for primary actions in karaoke workflows.
- Avoid decorative icon overload.

## Forms

- Keep forms short and task-oriented.
- Use clear labels, helper text, and validation messages.
- Place the most important input first.
- Make tap targets large enough for handheld use.
- Show submission progress and preserve entered data when validation fails.

## Tables

- Use tables only when tabular structure adds clarity.
- Keep table density readable on small screens.
- Prefer simplified rows, cards, or stacked layouts when a table would be cramped on mobile.
- Use headers and row labels that are easy to scan during a live session.

## Dialogs

- Use dialogs for focused, interruptive tasks only.
- Keep dialog content short and actionable.
- Ensure the primary action is obvious and the dismissal path is clear.
- Do not overload dialogs with multiple unrelated tasks.

## Animations

- Use motion sparingly and purposefully.
- Favor short transitions that help users understand change.
- Avoid distracting or flashy effects during live session use.
- Keep feedback animations tied to meaningful state changes such as loading, success, or queue updates.

## Responsive Behavior

- Design mobile-first, then enhance for larger screens.
- Keep the guest journey usable with one hand on a phone.
- Ensure critical actions remain visible and accessible at common phone widths.
- Expand layouts on larger screens without changing the core interaction model.
- Avoid dense multi-column layouts unless the screen size clearly supports them.

## Accessibility

- Use semantic HTML and meaningful labels.
- Maintain visible focus states for keyboard users.
- Keep contrast levels high enough for readability in live environments.
- Make all important actions reachable by keyboard and touch.
- Avoid communicating status only through motion, shape, or color.
- Write concise, understandable text for buttons, helper copy, and error states.

## Practical Rules

- Every screen should answer: where am I, what can I do next, and what is the current session state?
- Prefer clarity over novelty.
- Keep guest flows simpler than admin flows.
- Test design decisions at real mobile sizes before considering them complete.
