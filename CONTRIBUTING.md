# Contributing to Eventify

Eventify is developed by a three-person React frontend team.

## Branch strategy

- `main`: stable, portfolio-ready version. Do not push directly.
- `develop`: integration branch. All feature pull requests target this branch.
- `feature/*`: short-lived branches for individual tasks.

The Team Leader reviews and merges pull requests into `develop`. Only verified, stable work is promoted from `develop` to `main`.

## Daily workflow

1. Pick an assigned GitHub Issue.
2. Move its Project status to **In Progress**.
3. Start from the latest `develop`.
4. Work only on the files and feature described by the Issue.
5. Commit with clear messages.
6. Push your feature branch.
7. Open a Pull Request targeting `develop`.
8. Move the Issue to **In Review**.
9. Respond to review comments and push requested fixes.
10. After approval and merge, move the Issue to **Done**.

## Branch names

Use descriptive names, for example:

- `feature/events-discovery`
- `feature/booking-flow`
- `feature/my-bookings`
- `fix/mobile-navbar`

## Pull request rules

- Never merge your own Pull Request.
- Do not push directly to `main` or `develop`.
- Keep each PR focused on one Issue.
- Reference the related Issue in the PR description (for example, `Closes #1`).
- Attach screenshots for UI changes.
- Resolve merge conflicts before requesting final review.
- Make sure `npm run build` passes.

## Team coordination

Do not independently change shared routing, global providers, shared layout components, or global styles without coordinating with the Team Leader. Reuse the existing project structure and shared Booking Context.
