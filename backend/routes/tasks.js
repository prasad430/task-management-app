/**
 * Tasks Router - CRUD endpoints
 * -----------------------------
 *   GET    /tasks       -> list all tasks
 *   GET    /tasks/:id   -> get a single task
 *   POST   /tasks       -> create a task
 *   PUT    /tasks/:id   -> update a task
 *   DELETE /tasks/:id   -> delete a task
 *
 * Task model: { id, title, description, completed, priority, createdAt, updatedAt }
 */

const express = require('express');
const { v4: uuidv4 } = require('uuid');

const store = require('../store');

const router = express.Router();

const VALID_PRIORITIES = ['low', 'medium', 'high'];

/** Validate and normalize an incoming task payload. */
function validateTaskInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  // title
  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title must be a non-empty string');
    } else {
      data.title = body.title.trim();
    }
  } else if (!partial) {
    errors.push('title is required');
  }

  // description (optional)
  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      errors.push('description must be a string');
    } else {
      data.description = body.description.trim();
    }
  } else if (!partial) {
    data.description = '';
  }

  // completed (optional boolean)
  if (body.completed !== undefined) {
    if (typeof body.completed !== 'boolean') {
      errors.push('completed must be a boolean');
    } else {
      data.completed = body.completed;
    }
  } else if (!partial) {
    data.completed = false;
  }

  // priority (optional enum)
  if (body.priority !== undefined) {
    if (!VALID_PRIORITIES.includes(body.priority)) {
      errors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}`);
    } else {
      data.priority = body.priority;
    }
  } else if (!partial) {
    data.priority = 'medium';
  }

  return { errors, data };
}

// GET /tasks - list all tasks
router.get('/', (_req, res) => {
  res.json(store.getAll());
});

// GET /tasks/:id - single task
router.get('/:id', (req, res) => {
  const task = store.getById(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// POST /tasks - create
router.post('/', (req, res) => {
  const { errors, data } = validateTaskInput(req.body || {});
  if (errors.length) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const now = new Date().toISOString();
  const task = {
    id: uuidv4(),
    title: data.title,
    description: data.description,
    completed: data.completed,
    priority: data.priority,
    createdAt: now,
    updatedAt: now,
  };

  store.add(task);
  res.status(201).json(task);
});

// PUT /tasks/:id - update
router.put('/:id', (req, res) => {
  const existing = store.getById(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { errors, data } = validateTaskInput(req.body || {}, { partial: true });
  if (errors.length) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const updated = store.update(req.params.id, {
    ...data,
    updatedAt: new Date().toISOString(),
  });

  res.json(updated);
});

// DELETE /tasks/:id - delete
router.delete('/:id', (req, res) => {
  const removed = store.remove(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json({ message: 'Task deleted', task: removed });
});

module.exports = router;
