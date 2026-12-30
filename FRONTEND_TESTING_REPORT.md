# TeamSync frontend testing report

Tested on 30 December 2026 with Node.js 22 and Google Chrome on Linux.

## Results

| Check | Before | Now |
|---|---|---|
| `npm run build` | Failed | Passes, with a warning that the main file is over 500 kB before compression |
| `npm run lint` | 17 errors, 2 warnings | No problems |
| `npm test` | No tests | 29 of 29 pass, in 6 files |
| Browser journeys | None | All 60 pass, with no unexpected console errors |
| Layout and accessibility script | None | No problems found |

## Automated tests in the repository

| File | Covers |
|---|---|
| `axiosInstance.test.js` | One shared token refresh, retry, sign-out only when the session is over |
| `authSlice.test.jsx` | Session state, no password data kept |
| `errors.test.js` | Error messages |
| `exportEmployees.test.js` | CSV quoting and spreadsheet formula protection |
| `Chat.test.jsx` | New chats, sending, and Add Members, with a stand-in for the hook |
| `attendanceTime.test.js` | Office clock, worked time, attendance rate |

## Browser journeys

Run against `team-sync-Backend` at commit `84816fa` with the admin sign-up fix, the new chat, attendance and documents APIs, and a local MongoDB. The tasks and dashboard routes were mounted in a test copy.

- **Session:** validation, wrong password, server down, silent token refresh, expired session, logout, return to the requested page.
- **Employees:** create, duplicate email, search, filters, edit, delete, CSV export. An admin cannot delete or deactivate their own account.
- **Departments:** create, duplicate name, add members.
- **Tasks:** create, search, change status, move on the board, reassign, delete.
- **Chat:** three people signed in at the same time, one on a phone-sized screen. Direct chat, group, add members, unread count, live messages, older messages, failed send, expired session.
- **Attendance:** check-in, check-out, an outdated tab, admin day view, leave, holiday.
- **Documents:** upload rules, review, edit, search, download of the exact file, delete, own documents only.
- **Access:** admin and employee pages are closed to the other role. Deactivated employees are stopped.
- **Other:** dashboards, profile, settings, theme, page search, not-found pages.

The same pages were also opened against the backend without the tasks and dashboard routes. They say the feature isn't available on the server, and the rest keeps working.

## Layout and accessibility

A script opened every page at 360, 768, 1024 and 1440 pixels wide. It checked for sideways scrolling, controls without a name, duplicate ids, one main heading per page, the mobile menu, and keyboard focus in dialogs.

## Not tested

- Signing in or changing data on the live server at `api.team-sync.co.in`. Only signed-out read requests were made. Its auth, employee and department routes answer, its tasks and dashboard routes return 404, and it accepts browsers only from `localhost:5173` and `localhost:5174` among the addresses tried.
- A successful avatar upload, which needs ImageKit keys.
- Chat with many people at once, or behind the live server's proxy, which must not buffer the event stream.
- The new backend APIs have no automated tests in the backend repository. 30 checks were run against a local server.
- Safari, Firefox and real phones.
- Screen readers, colour contrast, and performance with large amounts of data.

The browser scripts are not in the repository, because they need a running backend and database.
