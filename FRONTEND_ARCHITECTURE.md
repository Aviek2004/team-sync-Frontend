# TeamSync frontend architecture

Sections 1 to 9 describe how the app is built. Sections 10 to 14 are the audit of the code **as it was found on 30 December 2026** (commit `9d24ca3`), before any change. For the current state of each module see `FRONTEND_FEATURE_STATUS.md`.

API facts come from reading `Aviek2004/team-sync-Backend` at commit `84816fa` and from running it locally. Signed-out read requests to `api.team-sync.co.in` later showed the same mounted and missing routes.

## 1. Technology stack

| Area | Library |
|---|---|
| UI | React 19, JavaScript (no TypeScript) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 with CSS variables in `src/index.css` |
| Routing | `react-router` 8 (`createBrowserRouter`) |
| Client state | Redux Toolkit (`auth`, `theme`, `toast`) |
| Server state | TanStack Query 5 |
| HTTP | One Axios instance with cookies enabled |
| Forms | React Hook Form 7 |
| Icons | Lucide React |
| Tests | Vitest and Testing Library |

## 2. Folder structure

```
src/
  app/            routes, layouts, route guards, navigation, Redux store, query client
  config/         Axios instance
  shared/         code used by several features: ui, hooks, state, utils
  test/           test setup
  features/
    auth/         login, register, session
    dashboard/    shell (sidebar, top bar) and home page
    chats/        chat
    settings/     settings
    admin Module/     attendance, departments, documents, employees, tasks
    employee Module/  MyTask, attendance, documents, profile
```

Each feature follows `api/` → `hooks/` → `ui/components` and `ui/pages`. The tasks module is the most complete example of this pattern, and other modules should follow it.

## 3. Component architecture

Pages are loaded on demand, and a failed page shows an error inside the layout. Pages compose feature components. Hooks own data fetching and mutations. API files contain only Axios calls and let errors reach the hook. `TaskWorkspace` is shared by the admin Task page and the employee My Task page, because the backend already limits employees to their own tasks. `DocumentWorkspace` works the same way.

Chat listens to `GET /chats/stream` in `useChatStream`. An event only names the conversation that changed, and TanStack Query then loads it again.

## 4. Routing

| Path | Access | Page |
|---|---|---|
| `/`, `/register` | Signed out | Login, Register |
| `/home`, `/home/chat`, `/home/setting` | Signed in | Dashboard, Chat, Settings |
| `/home/employee`, `/home/add-employee`, `/home/task`, `/home/department`, `/home/all-departments`, `/home/team-attendance`, `/home/document` | Admin | Admin modules |
| `/home/myTask`, `/home/attendance`, `/home/my-documents`, `/home/profile` | Employee | Employee modules |

`/unauthorized` and a not-found page cover everything else.

`PublicRoute`, `ProtectedRoute` and `RoleBaseRoute` guard these. They wait for the session check, and signing in returns the user to the page they asked for. They only control what is shown. The backend must enforce permissions.

## 5. Authentication flow

1. `POST /auth/login` sets two httpOnly cookies: `accessToken` (15 minutes) and `refreshToken` (24 hours).
2. On page load the app calls `GET /auth/me` to restore the session.
3. `GET /auth/get-accessToken` issues a new access token from the refresh cookie.
4. `POST /auth/logout` clears both cookies.

A 401 triggers one refresh, shared by every request that is waiting, and then a retry. If the refresh is refused the user is signed out and the query cache is cleared. A network failure or server error does not sign anyone out.

No token is readable by JavaScript or kept in localStorage. The only thing in localStorage is the theme.

## 6. State management

Redux holds the signed-in user, the theme and toast messages. TanStack Query holds everything that comes from the server. Local component state holds form and modal state.

## 7. API integration

All requests go through `src/config/axiosInstance.jsx`. Responses have the shape `{ statusCode, success, message, data }`, except `/auth/me`, which returns `{ message, user }`.

| Endpoint | Access | In the backend code |
|---|---|---|
| `/auth/register`, `/login`, `/me`, `/get-accessToken`, `/logout` | - | Working |
| `GET /employee`, `POST /employee/create`, `PATCH /employee/update/:id`, `DELETE /employee/delete/:id` | Admin | Working |
| `GET /employee/:id`, `POST /employee/upload-profile` | Signed in | Working |
| `GET /departments` | Signed in | Working |
| `POST /departments/create`, `PATCH /departments/assign/:id`, `GET /departments/analytics` | Admin | Working |
| `/tasks/*` (8 routes) | Signed in, some admin | **Written but not mounted, returns 404** |
| `GET /dashboard/stats` | Signed in | **Written but not mounted, returns 404** |
| `/chats/*`, `/attendance/*`, `/documents/*` | Signed in, some admin | Working on the branch `feature/chat-attendance-documents` |
| Notifications, leave requests | - | **Do not exist** |

## 8. Design system

Dark by default, with a `light` class on `<body>` for the light theme. Colours are CSS variables in `src/index.css`. Purple (`--accent`) marks general actions. Gold (`--tertiary`) is used in tasks, departments, attendance and profile.

## 9. Reusable components

All in `src/shared/ui`: `Modal`, `ConfirmModal`, `Avatar`, `Pagination`, `EmployeePicker`, `ErrorState`, `EmptyState`, `NotConnectedNotice`, `PageLoader`, `MessagePage` and `Toaster`. Shared hooks are `useToast` and `useDebouncedValue`. `getErrorMessage` turns any request error into text for the user.

---

# Audit of the original code

## 10. Working features

- Login request, theme toggle and logout.
- The tasks UI (list, board, create, assign, delete) was complete, but it depends on routes the backend does not mount.
- Department list and Add Employee called the real API.

## 11. Incomplete features

| Module | What was missing |
|---|---|
| Dashboard | Every number, chart, activity and team member was hardcoded. No employee version. The greeting had no name. |
| Employees | Eight sample employees. A complete API hook existed but was unused. |
| Departments | "Update" and "Delete" closed their dialogs without saving. The department count was hardcoded to 04. |
| Chat | Sample conversations only. |
| Attendance | Sample records. Check-in was lost on refresh. |
| Documents | Sample records. Uploads never left the browser. |
| Profile | Rendered empty, because no employee was passed in. |
| Settings | Profile and notification choices were saved only in the browser. |
| Register | The form only wrote to the console. |

## 12. Broken functionality

1. **The production build failed on Linux.** Imports used `admin module` and `employee module`, but the folders are `admin Module` and `employee Module`. Windows hides this.
2. Refreshing a nested page sent the user back to `/home`, because the guards redirected before the session was checked.
3. A failed login showed nothing. The loading state also unmounted the form and cleared it.
4. Expired access tokens were never refreshed, so the app stopped working after 15 minutes.
5. The employee page crashed on Edit (`setEditingEmployee` was not defined) and Add Employee had no handler.
6. The chat Add Members button crashed (`setChannels` was not defined).
7. Department employee selection compared `id` with `_id`, so checkboxes never appeared ticked.
8. `/unauthorized` was used as a redirect but did not exist, and there was no not-found page.
9. API errors were swallowed in the employee and department files, so "created successfully" appeared after failures.
10. Every navigation item used the same icon, and the sidebar did not work on small screens.
11. New employees silently received the password `12345678`.
12. Cached data stayed in memory after logout and could be shown to the next user.

## 13. Technical debt

- `src/index.css` defined most colours twice, with different values.
- The API URL was hardcoded although `VITE_API_URL` existed.
- `react-router-dom` 7 was installed next to `react-router` 8 and never used.
- The router was rebuilt on every render of `AppRoutes`.
- Buttons with no behaviour: Google and GitHub sign-in, forgot password, stay signed in, workspace search, notifications.

## 14. Backend findings

Confirmed by running the backend locally.

| Severity | Finding |
|---|---|
| **Critical** | `POST /auth/register` accepts `role: "admin"`, so anyone can create an administrator. |
| **High** | Register, login, create employee and get employee return the bcrypt password hash. Most of them also return the refresh token. |
| **High** | Any signed-in employee can delete any task once tasks are mounted. `DELETE /tasks/delete/:id` has no role check. |
| High | `tasks.routes.js` and `dashboard.routes.js` are never mounted in `src/app.js`. |
| High | Inactive employees can still sign in and call the API. |
| Medium | The refresh token check (`!refreshToken === employee.refreshToken`) never rejects, so logout does not revoke a stolen token. |
| Medium | `totalEmployees` in `/dashboard/stats` counts tasks, not employees. |
| Medium | Validation errors return status 500 instead of 400 or 422. |
| Medium | CORS allows only `localhost:5173` and `localhost:5174`, so a deployed frontend on another domain is blocked. |

## Recommended improvements, in order

1. Fix the build, routing and session handling.
2. Connect employees, departments, dashboard, profile and settings to the real API.
3. Remove sample data everywhere, and state clearly where a backend API is missing.
4. Fix the backend security findings and mount the two routers.
5. Build the chat, attendance and documents APIs, then connect their pages.
