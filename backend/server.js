/**
 * Task Management Application - Express Server
 * --------------------------------------------
 * Sets up a Node.js + Express server that exposes CRUD endpoints
 * for managing tasks. Tasks are persisted to a JSON file (data/tasks.json).
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');

const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;

// ----- Middleware -----
// Allow the frontend (running on a different origin) to call this API.
// CORS_ORIGIN can be a comma-separated list of allowed origins, or "*".
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(
  cors({
    origin: corsOrigin === '*' ? '*' : corsOrigin.split(',').map((o) => o.trim()),
  })
);

// Parse incoming JSON request bodies.
app.use(express.json());

// Simple request logger so we can see traffic in the terminal / deploy logs.
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// ----- Routes -----
// Health check (useful for Render and uptime monitors).
app.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'task-management-backend',
    message: 'Task Management API is running. See /tasks for the resource.',
  });
});

app.get('/health', (_req, res) => res.json({ status: 'healthy' }));

// Mount the tasks CRUD router.
app.use('/tasks', tasksRouter);

// ----- 404 handler -----
app.use((_req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// ----- Centralized error handler -----
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Only start listening when run directly (not when imported by tests).
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ Task Management API listening on port ${PORT}`);
  });
}

module.exports = app;
