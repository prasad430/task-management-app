/**
 * Task API service
 * -----------------
 * Centralizes all HTTP calls to the backend using Axios. Components
 * import these functions instead of calling the API directly.
 */

import axios from 'axios';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

// Pre-configured axios instance pointing at the tasks resource.
const api = axios.create({
  baseURL: `${API_BASE_URL}/tasks`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

/** GET /tasks - fetch all tasks */
export async function getTasks() {
  const { data } = await api.get('/');
  return data;
}

/** GET /tasks/:id - fetch a single task */
export async function getTask(id) {
  const { data } = await api.get(`/${id}`);
  return data;
}

/** POST /tasks - create a new task */
export async function createTask(task) {
  const { data } = await api.post('/', task);
  return data;
}

/** PUT /tasks/:id - update an existing task */
export async function updateTask(id, updates) {
  const { data } = await api.put(`/${id}`, updates);
  return data;
}

/** DELETE /tasks/:id - delete a task */
export async function deleteTask(id) {
  const { data } = await api.delete(`/${id}`);
  return data;
}

export default { getTasks, getTask, createTask, updateTask, deleteTask };
