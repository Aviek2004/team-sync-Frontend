# TeamSync frontend roadmap

As of 30 December 2026.

## Done

| Phase | Result |
|---|---|
| 1. Foundation | The production build works again. One theme file, shared components, lazy pages, error pages, tests |
| 2. Session | Login, register, logout, session restore and access token refresh |
| 3. Employees | The sample data is gone and the page uses the real API |
| 4. Departments | Create, list and add members with the real API |
| 5. Tasks | List and board use shared components and confirmations |
| 6. Dashboards, profile, settings | Real figures for admins and employees |
| 7. Chat, attendance, documents | Built in the backend and connected for admins and employees |
| 8. Responsive layout and accessibility | Checked from 360 to 1440 pixels wide |

## Next

| Order | Work | Where |
|---|---|---|
| 1 | Merge and deploy the admin sign-up fix and the new chat, attendance and documents APIs | Backend, written |
| 2 | Mount the tasks and dashboard routes, and restrict task deletion | Backend |
| 3 | Reject inactive accounts, make logout revoke the refresh token, allow the deployed address in CORS | Backend |
| 4 | Test everything against the live server, including avatar upload | Both |
| 5 | Edit and delete departments, password change and reset, notifications | Both |
| 6 | Leave requests by employees and a monthly attendance report | Both |
| 7 | Unread badge in the menu, leaving a group, files in chats | Both |

The proposed endpoints for step 5 are in `FRONTEND_FEATURE_STATUS.md`.

## Before calling it production ready

- Steps 1 to 4 are done.
- The office hours, days off and time zone are confirmed.
- The build and tests run in CI for every change.
