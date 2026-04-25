# TaskFlow — Angular 21 Frontend

A modern task manager frontend built with **Angular 21** (standalone), connecting to the ASP.NET Core backend.

---

## 🚀 Tech Stack

| Tool | Version |
|---|---|
| Angular CLI | 21.2.8 |
| Angular | 21.2.10 |
| Bootstrap | 5.3.3 |
| Bootstrap Icons | 1.11.3 |
| TypeScript | ~5.7 |

All components are **standalone** (no `NgModule`).

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/         # authGuard, noAuthGuard
│   │   ├── interceptors/   # JWT auth interceptor
│   │   └── services/       # AuthService, TaskService
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/      # Login page
│   │   │   └── register/   # Register page
│   │   └── tasks/
│   │       └── pages/      # Main dashboard (tasks-page)
│   └── shared/
│       └── models/         # Task, Auth TypeScript interfaces
├── environments/           # environment.ts (dev) / environment.production.ts
├── index.html
├── main.ts
└── styles.scss             # Global design tokens + base styles
```

---

## ⚙️ Setup

### Prerequisites
- Node.js 20+
- Angular CLI 21: `npm install -g @angular/cli@21`

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
ng serve

# App runs at: http://localhost:4200
```

### Backend
Make sure the ASP.NET Core backend is running at `http://localhost:5152`  
(configured in `src/environments/environment.ts`).

For production builds, update `src/environments/environment.production.ts` with your HTTPS URL.

---

## 🔑 Backend API Endpoints Used

| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/tasks` | JWT |
| POST | `/api/tasks` | JWT |
| PUT | `/api/tasks/{id}` | JWT |
| DELETE | `/api/tasks/{id}` | JWT |

---

## ✨ Features

- **JWT Authentication** — Login / Register with token stored in localStorage
- **Route Guards** — Protected routes redirect unauthenticated users
- **Dashboard** — Stats overview (total, active, completed, success rate)
- **Task Management** — Create, Edit, Toggle complete, Delete with confirmation
- **Search & Filter** — Filter by All / Active / Completed + text search
- **Responsive** — Works on mobile, tablet, and desktop
- **Skeleton loaders** — Loading states for better UX
- **Modals** — Add/Edit/Delete confirmation modals with animations
