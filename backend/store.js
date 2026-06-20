/**
 * Tiny file-backed data store for tasks.
 * --------------------------------------
 * Reads/writes tasks from data/tasks.json. Falls back to an in-memory
 * array if the file cannot be written (e.g. read-only deploy filesystem),
 * so the API keeps working either way.
 */

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data', 'tasks.json');

// In-memory cache that mirrors the file. This is the source of truth at runtime.
let tasks = [];
let usingMemoryOnly = false;

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf-8');
  }
}

function load() {
  try {
    ensureDataFile();
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    tasks = JSON.parse(raw || '[]');
  } catch (err) {
    console.warn('Could not read tasks.json, starting with empty list:', err.message);
    tasks = [];
  }
  return tasks;
}

function persist() {
  if (usingMemoryOnly) return;
  try {
    ensureDataFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
  } catch (err) {
    // Read-only filesystem (some free hosting tiers). Degrade gracefully.
    console.warn('Could not persist tasks.json, falling back to in-memory store:', err.message);
    usingMemoryOnly = true;
  }
}

// Load once on startup.
load();

module.exports = {
  getAll() {
    return tasks;
  },
  getById(id) {
    return tasks.find((t) => t.id === id);
  },
  add(task) {
    tasks.push(task);
    persist();
    return task;
  },
  update(id, updates) {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    tasks[idx] = { ...tasks[idx], ...updates };
    persist();
    return tasks[idx];
  },
  remove(id) {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    const [removed] = tasks.splice(idx, 1);
    persist();
    return removed;
  },
};
