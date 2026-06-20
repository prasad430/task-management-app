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

## 🚀 Getting Started (Local) — run on any laptop

The app has **two parts** that run at the same time in **two terminals**:
the backend API (port **5000**) and the frontend (port **3000**).
Start the backend first, then the frontend.

### Prerequisites

- **Node.js 18 or newer** and **npm** (comes with Node) — download: <https://nodejs.org>
- **Git** (only needed to clone the repo) — <https://git-scm.com>
- An **internet connection on first run** (to download npm packages and the
  Google Fonts used by the UI).

Check your versions:

```bash
node -v      # should print v18.x or higher
npm -v
```

### Step 0 — Get the code

```bash
git clone <your-repo-url> task-management-app
cd task-management-app
```

> If you already have the project folder (e.g. a zip), just open a terminal
> inside it and skip the clone.

### Step 1 — Start the backend (Terminal 1)

```bash
cd backend
npm install
npm start          # or: npm run dev   (auto-restarts on changes)
```

Leave this terminal running. The API is now at **http://localhost:5000**.
Quick check: open <http://localhost:5000/tasks> in a browser — you should see JSON.

> **Optional env file:** defaults work out of the box. To customize, copy
> `backend/.env.example` to `backend/.env`
> (Windows PowerShell: `Copy-Item .env.example .env` · macOS/Linux: `cp .env.example .env`).

Run the API tests (optional):

```bash
npm test
```

### Step 2 — Start the frontend (Terminal 2)

Open a **second** terminal (keep the backend running in the first):

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. The frontend automatically
talks to the backend at `http://localhost:5000` — no configuration needed.

> **Optional env file:** to point the frontend at a different backend URL,
> copy `frontend/.env.local.example` to `frontend/.env.local` and set
> `NEXT_PUBLIC_API_BASE_URL`. Not required for local use.

### Troubleshooting

| Problem | Fix |
|---------|-----|
| **"Can't reach the task service"** banner | The backend isn't running. Start it (Step 1) and refresh. |
| **Port 3000 / 5000 already in use** | Close the program using that port. To use another port instead: frontend → `npm run dev -- -p 3001`; backend → add `PORT=5050` to `backend/.env` (then set `NEXT_PUBLIC_API_BASE_URL=http://localhost:5050` in `frontend/.env.local`). |
| **`npm install` fails** | Confirm Node is **18+** (`node -v`), check your internet connection, then retry. |
| **`npm` or `node` not recognized** | Node/npm isn't installed or not on PATH — reinstall from nodejs.org and reopen the terminal. |
| **Fonts look plain** | The Google Fonts couldn't load (offline/firewall). The app still works; it falls back to a system font. |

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
