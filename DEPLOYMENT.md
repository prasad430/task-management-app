# Deployment Guide

This guide deploys the **backend to Render** and the **frontend to Vercel**.
(Netlify instructions for the frontend are included at the end.)

---

## 0. Push to GitHub first

```bash
git init                 # already done if you cloned this
git add .
git commit -m "Task Management Application"
git branch -M main
git remote add origin https://github.com/<you>/task-management-app.git
git push -u origin main
```

---

## 1. Backend → Render

### Option A — Manual Web Service
1. Sign in at <https://render.com> and click **New + → Web Service**.
2. Connect your GitHub repo.
3. Configure:
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/health`
4. Add environment variable (optional but recommended for production):
   - `CORS_ORIGIN` = `https://<your-frontend>.vercel.app`
5. Click **Create Web Service**. Render gives you a URL like
   `https://task-management-backend.onrender.com`.

### Option B — Blueprint (render.yaml)
The repo includes `backend/render.yaml`. On Render choose **New + → Blueprint**,
point it at the repo, and it provisions the service automatically.

> **Note:** Render's free tier has an ephemeral, often read‑only filesystem.
> The backend automatically falls back to an in‑memory store if it can't write
> `tasks.json`, so the API keeps working. For durable storage, attach a Render
> Disk or swap the store for a database.

Verify: open `https://<your-backend>.onrender.com/tasks` — you should see JSON.

---

## 2. Frontend → Vercel

1. Sign in at <https://vercel.com> and click **Add New → Project**.
2. Import your GitHub repo.
3. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Next.js (auto‑detected)
4. Add an **Environment Variable**:
   - `NEXT_PUBLIC_API_BASE_URL` = `https://<your-backend>.onrender.com`
5. Click **Deploy**.

After deploy, copy the Vercel URL (e.g. `https://task-manager.vercel.app`) and set it
as the backend's `CORS_ORIGIN` on Render, then redeploy the backend.

---

## 3. Frontend → Netlify (alternative)

Netlify supports Next.js via the official Next runtime.
1. **Add new site → Import an existing project** → pick the repo.
2. **Base directory:** `frontend`
3. **Build command:** `next build`
4. **Publish directory:** `.next`
5. Add environment variable `NEXT_PUBLIC_API_BASE_URL`.
6. Deploy.

---

## 4. Post‑deploy checklist

- [ ] `GET /tasks` returns JSON on the Render URL.
- [ ] Frontend loads and lists tasks.
- [ ] Create / edit / delete work end‑to‑end (check the Network tab).
- [ ] `CORS_ORIGIN` on the backend matches the frontend origin.
- [ ] No mixed‑content errors (both should be HTTPS).
