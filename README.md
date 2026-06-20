# Task Management Application

A full‑stack **Task Management Application** where users can **add, view, edit, and delete** tasks.

- **Frontend:** React / **Next.js** + **Material UI** + **Bootstrap** (Axios for API calls)
- **Backend:** **Node.js** + **Express** with a REST CRUD API
- **Storage:** tasks persisted to a JSON file (`backend/data/tasks.json`), with an in‑memory fallback
- **Deployment:** Backend on **Render**, Frontend on **Vercel** (or Netlify)

> This project was built to satisfy the assessment brief: a CRUD task app demonstrating
> proficiency in React/Next.js, Node/Express, CSS, Bootstrap, Material UI, deployment, and Git.

---

## ✨ Features

| Area | What's implemented |
|------|--------------------|
| **CRUD API** | `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id` |
| **Persistence** | JSON file store with graceful in‑memory fallback (read‑only hosts) |
| **Validation** | Server‑side validation of `title`, `description`, `completed`, `priority` |
| **Task model** | `id`, `title`, `description`, `completed` (+ `priority`, `createdAt`, `updatedAt`) |
| **Components** | Navbar, responsive task list, modal add/edit form, delete confirmation |
| **Service layer** | Axios service (`src/services/taskService.js`) centralizing all HTTP calls |
| **Material UI** | Table for the task list, form controls (TextField/Select/Checkbox), buttons, **Snackbars**, **Dialog (modal)**, Chips, LinearProgress |
| **Bootstrap** | Responsive grid, **Navbar**, **Alert**, layout utilities |
| **Responsive** | MUI Table on desktop/tablet, stacked cards on mobile; fully fluid layout |
| **Enhanced UX** | Modal dialog for add/edit (no separate page), Snackbar feedback on every operation |
| **Status indicator** | Completed tasks get strikethrough + tinted row (CSS) |
| **Priority** | Badge (Chip) **and** progress bar (LinearProgress) per task |
| **Filtering** | All / Active / Done segmented filter + live stats |
| **Visual identity** | "Momentum" design: teal/persimmon/jade palette, custom font trio, animated completion-ring hero |

---

## 📁 Project Structure

```
Full_stack_Assignment/
├── backend/                     # Node.js + Express REST API
│   ├── data/tasks.json          # JSON data store (seed data included)
│   ├── routes/tasks.js          # CRUD route handlers + validation
│   ├── store.js                 # File-backed data store (in-memory fallback)
│   ├── server.js                # Express app + middleware
│   ├── test/api.test.js         # Integration tests for all endpoints
│   ├── postman_collection.json  # Importable Postman collection
│   ├── render.yaml              # Render deployment blueprint
│   ├── .env.example
│   └── package.json
│
├── frontend/                    # Next.js + Material UI + Bootstrap
│   ├── pages/
│   │   ├── _app.js              # Theme, Bootstrap CSS, emotion cache
│   │   ├── _document.js         # MUI/emotion SSR setup
│   │   └── index.js             # Main dashboard page
│   ├── src/
│   │   ├── components/          # Navbar, TaskList, TaskForm, ConfirmDialog, PriorityIndicator
│   │   ├── services/taskService.js  # Axios API client
│   │   ├── models/Task.js       # Task model + helpers
│   │   ├── theme.js             # MUI theme
│   │   └── createEmotionCache.js
│   ├── styles/globals.css       # Task status / priority CSS
│   ├── vercel.json
│   ├── .env.local.example
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🚀 Getting Started (Local)

### Prerequisites
- Node.js **18+** and npm

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env        # optional; defaults work out of the box
npm run dev                 # or: npm start
```

The API runs at **http://localhost:5000**.

Run the endpoint tests:

```bash
npm test
```

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.local.example .env.local   # sets NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
npm run dev
```

The app runs at **http://localhost:3000** and talks to the backend automatically.

---

## 🔌 API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| GET | `/tasks` | List all tasks | — |
| GET | `/tasks/:id` | Get one task | — |
| POST | `/tasks` | Create a task | `{ title, description?, completed?, priority? }` |
| PUT | `/tasks/:id` | Update a task | any subset of the fields above |
| DELETE | `/tasks/:id` | Delete a task | — |

**Task object**

```json
{
  "id": "uuid",
  "title": "string (required)",
  "description": "string",
  "completed": false,
  "priority": "low | medium | high",
  "createdAt": "ISO timestamp",
  "updatedAt": "ISO timestamp"
}
```

**Example — create a task**

```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write docs","description":"Finish README","priority":"high"}'
```

### Testing with Postman
Import `backend/postman_collection.json` into Postman. Set the `baseUrl` collection
variable (defaults to `http://localhost:5000`) and the `taskId` variable after creating a task.

---

## 🎨 Design — the "Momentum" identity

The UI has a deliberate visual identity rather than stock component defaults:

- **Palette:** deep **teal** app bar, warm sage‑gray canvas, **persimmon** accent for actions/high‑priority, **jade** for completion.
- **Typography:** a three‑face pairing — **Bricolage Grotesque** (display), **Inter** (UI/body), **Space Grotesk** (numerals & the ring percentage), loaded from Google Fonts.
- **Hero:** an animated **completion‑ring** with a time‑aware greeting — progress is the page's thesis.
- **Details:** segmented All/Active/Done filter, circular complete toggles, priority rail + pill badges + slim progress bars, and a single staggered load‑in animation (honors `prefers-reduced-motion`).

Tokens live in [`src/theme.js`](frontend/src/theme.js) (MUI theme + component overrides) and [`styles/globals.css`](frontend/styles/globals.css) (CSS custom properties).

### Bootstrap vs Material UI

Both libraries are used intentionally to demonstrate proficiency:

- **Bootstrap** powers the responsive `Container`, the top **Navbar**, and the **Alert** error banner (plus its grid utilities); the hero/stat layout uses CSS flexbox.
- **Material UI** powers the data **Table**, the **modal Dialog** add/edit form and its form controls, **Snackbar** feedback, the completion **ring** (`CircularProgress`), and the themed buttons/toggles. Priority badges and progress bars are custom, brand‑colored components.

Emotion's cache is configured with `prepend: true` so the two stylesheets coexist predictably.

---

## ☁️ Deployment

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for full step‑by‑step instructions. Summary:

### Backend → Render
1. Push this repo to GitHub.
2. On Render: **New + → Web Service** → connect the repo.
3. Root directory: `backend` · Build: `npm install` · Start: `npm start`.
4. (Optional) set `CORS_ORIGIN` to your frontend URL.
5. Render provides a URL like `https://task-management-backend.onrender.com`.

A `render.yaml` blueprint is included for one‑click Blueprint deploys.

### Frontend → Vercel
1. On Vercel: **Add New → Project** → import the repo.
2. Set **Root Directory** to `frontend`.
3. Add env var `NEXT_PUBLIC_API_BASE_URL` = your Render backend URL.
4. Deploy. Vercel auto‑detects Next.js.

> Remember to set the backend `CORS_ORIGIN` to the deployed frontend origin for production.

---

## 🔧 Tech Stack

- **Frontend:** Next.js 14, React 18, Material UI 5, react‑bootstrap / Bootstrap 5, Axios, Emotion
- **Backend:** Node.js, Express 4, uuid, cors, dotenv
- **Tooling:** nodemon, Postman collection, npm

---

## 📝 License

MIT
