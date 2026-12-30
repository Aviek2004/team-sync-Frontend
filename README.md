# TeamSync – Employee Management System

**TeamSync** is a modern employee management and team collaboration platform designed to simplify organizational workflows. It provides a centralized interface for managing employees, departments, tasks, and administrative operations.

The application aims to improve team productivity, streamline employee management, and make organizational processes more efficient.

## 🚀 Features

- **Authentication & Authorization** – Secure login, registration, and role-based access.
- **Admin Dashboard** – Centralized dashboard for managing organizational activities.
- **Employee Management** – Manage employee information and records.
- **Department Management** – Create, view, and manage organizational departments.
- **Task Management** – Organize, assign, and track tasks.
- **Role-Based Access Control** – Separate access and functionality for Admin and Employee roles.
- **Responsive UI** – Interface designed for different screen sizes.
- **API Integration** – Communicates with the backend through REST APIs.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| JavaScript (ES6+) | Application logic |
| Tailwind CSS | Styling |
| Vite | Development and build tool |
| React Router | Client-side routing |
| Redux Toolkit | State management |
| Axios | API communication |
| TanStack Query | Server-state management |

## 📥 Installation

You need Node.js 22.22.2 or newer and the [TeamSync backend](https://github.com/Aviek2004/team-sync-Backend).

```bash
git clone https://github.com/Aviek2004/team-sync-frontend.git
cd team-sync-frontend
npm install
```

Runtime and development dependencies are listed in `package.json`. Nothing has to be installed globally.

## ⚙️ Environment Variables

| Variable | Meaning | Example |
|---|---|---|
| `VITE_API_URL` | Backend address, including `/api` | `http://localhost:4000/api` |

The committed `.env` points to `https://api.team-sync.co.in/api`. To use a local backend, create `.env.local`, which Git ignores:

```bash
cp .env.example .env.local
```

Everything in a `VITE_` variable is visible in the browser, so never put a secret there.

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server on http://localhost:5173 |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Runs the tests once |

## 🚢 Production Build

1. Set `VITE_API_URL` for the target server. It is fixed at build time.
2. Run `npm ci` and then `npm run build`.
3. Host the `dist/` folder, and send every unknown path to `index.html`. Without that, refreshing `/home/employee` gives a 404.
4. Add the frontend's address to the CORS list in the backend's `src/app.js`. It currently allows only `localhost:5173` and `localhost:5174`.

## 📁 Structure

```
src/
  app/        routes, layouts, route guards, store
  config/     Axios instance
  shared/     components, hooks and helpers used by several features
  features/   auth, dashboard, chats, settings, admin Module, employee Module
```

| Document | Content |
|---|---|
| [FRONTEND_ARCHITECTURE.md](FRONTEND_ARCHITECTURE.md) | How the app is built, and the original audit |
| [FRONTEND_FEATURE_STATUS.md](FRONTEND_FEATURE_STATUS.md) | What works, what doesn't, and which APIs are missing |
| [FRONTEND_IMPLEMENTATION_ROADMAP.md](FRONTEND_IMPLEMENTATION_ROADMAP.md) | What is done and what comes next |
| [FRONTEND_TESTING_REPORT.md](FRONTEND_TESTING_REPORT.md) | What was tested and what was not |

## 🩺 Troubleshooting

| Problem | Cause and fix |
|---|---|
| "This feature isn't available on the server yet" | The backend is missing that route. Tasks and dashboard are written but not mounted, chat, attendance and documents need the new backend version. See the feature status document. |
| Every request fails with a CORS error | The backend does not allow this address. Use port 5173 or 5174, or add yours to its CORS list. |
| Sign-in succeeds but the next page returns to the login page | The browser dropped the cookies. They are `Secure` and `SameSite=None`, so the server needs HTTPS. `localhost` is the exception in Chrome. |
| A changed `.env` has no effect | Restart `npm run dev`, or build again. |
| The build fails with "Could not resolve" only on Linux or in CI | An import's letter case differs from the folder name, such as `admin module` instead of `admin Module`. |

## 🔗 Backend Integration

TeamSync Frontend communicates with a separate backend service through REST APIs.

The backend handles:
- Authentication and authorization
- Employee records
- Department operations
- Task management
- Database operations

## 🖥️ Application Modules

- Admin Panel
- Employee Panel
- Dashboard
- Employee Management
- Department Management
- Task Management
- Authentication

## 🚧 Project Status

**Status:** Under active development, not yet ready for production.

Chat, attendance and documents need the backend branch `feature/chat-attendance-documents`. See [FRONTEND_FEATURE_STATUS.md](FRONTEND_FEATURE_STATUS.md).

## 👨‍💻 Developer

**Aviek Roy**

- GitHub: [@Aviek2004](https://github.com/Aviek2004)
- LinkedIn: [Aviek Roy](https://www.linkedin.com/in/aviek-roy-76b729356/)

**Built with ❤️ using React.js**
