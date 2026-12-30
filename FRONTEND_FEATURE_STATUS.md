# TeamSync frontend feature status

As of 30 December 2026. "Tested" means tested in Chrome against `team-sync-Backend` (commit `84816fa`, plus the admin sign-up fix and the new chat, attendance and documents APIs) running locally. On the live server only signed-out read requests were made. They show the same routes as the repository: tasks, dashboard, chat, attendance, documents and notifications all return 404. The new APIs reach it only after the backend branch is merged and deployed.

## Summary

| Module | Status |
|---|---|
| Sign in, register, sign out, session refresh | Working, tested |
| Employees: list, search, filter, add, edit, activate, delete, CSV export | Working, tested |
| Departments: list, search, create, add members | Working, tested |
| Tasks: list, board, create, assign, change status, delete | Working **only when the backend mounts its tasks routes** |
| Admin and employee dashboards | Working. The task figures need the tasks and dashboard routes |
| Profile, name and email settings, theme | Working, tested |
| Avatar upload | Connected. Failure was tested, success was not, because it needs ImageKit keys |
| Chat for admins and employees: direct chats, groups, add members, unread counts, live messages | Working with the new backend branch, tested |
| Attendance: check-in, check-out, history, admin day view, leave and holidays | Working with the new backend branch, tested |
| Documents: upload, review, edit, download, delete, own documents for employees | Working with the new backend branch, tested |
| Notifications, password change, password reset | **Not available.** No backend API |
| Edit or delete a department | **Not available.** No backend API |
| Employees editing their own name or email | **Not available.** Only an admin may call the update route |

Pages whose API is missing say so. They show no sample data and never report a success that did not happen.

## Turning on tasks and dashboard figures

The backend has both routers but never uses them. In `src/app.js`, next to the other routes:

```js
app.use("/api/tasks", require("./routes/tasks.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));
```

This was tested on a copy of the backend and has **not** been applied to the repository. Add a role check to `DELETE /tasks/delete/:taskId` at the same time, because any signed-in employee can delete any task through it.

## Removed because nothing was behind them

Google and GitHub sign-in, forgot password, stay signed in, privacy and terms links, the notification bell, and the department Update and Delete dialogs. Each can return once the backend supports it.

## Chat, attendance and documents APIs

They are on the backend branch `feature/chat-attendance-documents`. Until that is deployed, the three pages say the feature isn't available on the server yet. Responses use the backend's usual `{ statusCode, success, message, data }`.

### Chat

| Endpoint | Body | `data` |
|---|---|---|
| `GET /chats` | | Own conversations with `lastMessage` and `unreadCount` |
| `POST /chats` | `{ isGroup, name, members: [id] }` | The conversation. A direct chat that exists is returned again |
| `GET /chats/people` | | Active colleagues to chat with |
| `GET /chats/:id/messages?before=&limit=` | | `{ messages, hasMore }`, oldest first |
| `POST /chats/:id/messages` | `{ text }`, up to 2000 characters | The message |
| `PATCH /chats/:id/members` | `{ members: [id] }` | The conversation, groups only |
| `PATCH /chats/:id/read` | | |
| `GET /chats/stream` | | Server-sent events |

- Only members can read a conversation. That includes admins, who cannot read other people's chats.
- Messages are announced through server-sent events, so they appear without reloading. If that connection is lost, the page asks every 15 seconds until it is back.
- The open connections are kept in the memory of one server process. With several processes, or on serverless hosting, this needs a shared channel such as Redis.
- Not included: files in chats, editing or deleting messages, leaving a group, and an unread badge in the menu.

### Attendance

| Endpoint | Access | Purpose |
|---|---|---|
| `GET /attendance/me?month=YYYY-MM` | Employee | Own month |
| `POST /attendance/check-in`, `POST /attendance/check-out` | Employee | The server sets the time |
| `GET /attendance?date=YYYY-MM-DD` | Admin | Everyone on one day |
| `PATCH /attendance/mark` | Admin | `{ date, status, employees: [id] }` |

These office rules are assumptions. Change them with environment variables on the backend:

| Variable | Default | Meaning |
|---|---|---|
| `OFFICE_TIME_ZONE` | `Asia/Kolkata` | The clock that decides the day |
| `OFFICE_LATE_AFTER` | `10:00` | A later check-in counts as late |
| `OFFICE_DAYS_OFF` | `0,6` | Days without work, 0 is Sunday |

- A past working day without a record counts as absent. Days before the first record of the company, or before the person joined, do not.
- Check-out must be on the same day, so night shifts past midnight are not supported.
- Employees cannot request leave themselves. An admin marks it.

### Documents

| Endpoint | Access | Purpose |
|---|---|---|
| `GET /documents` | Admin: all. Employee: own | Search, `category`, `status`, `sort`, pages and counts |
| `POST /documents` | Both | Multipart with `file`. An employee's upload is always their own and pending |
| `GET /documents/:id/file` | Admin or owner | Download |
| `PATCH /documents/:id` | Admin | Name, category, status, description |
| `DELETE /documents/:id` | Admin, or the owner while it is pending | |

- Files are stored in MongoDB (GridFS), not on ImageKit, because anyone with an ImageKit link can open the file. They count towards the database's storage limit.
- Files can have up to 10 MB: PDF, Word, Excel, PNG or JPG. The server checks how the file begins, not only its name. It does not scan for viruses.

## Missing APIs

These endpoints **do not exist**. They are proposals.

| Endpoint | Purpose |
|---|---|
| `PATCH /departments/:id`, `DELETE /departments/:id` | Edit and delete a department |
| `PATCH /auth/me` | Change own name or email |
| `PATCH /auth/password` | Change own password, needs the current one |
| `POST /auth/forgot-password`, `POST /auth/reset-password` | Password reset by email |
| `GET /notifications`, `PATCH /notifications/:id/read` | Notifications |
