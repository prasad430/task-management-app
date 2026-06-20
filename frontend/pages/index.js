import * as React from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import {
  Snackbar,
  Alert as MuiAlert,
  CircularProgress,
  Box,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Paper,
} from '@mui/material';

import AppNavbar from '../src/components/Navbar';
import TaskList from '../src/components/TaskList';
import TaskForm from '../src/components/TaskForm';
import ConfirmDialog from '../src/components/ConfirmDialog';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../src/services/taskService';
import { normalizeTask } from '../src/models/Task';

export default function HomePage() {
  const [tasks, setTasks] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState('');

  // Add/Edit modal state
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingTask, setEditingTask] = React.useState(null);
  const [saving, setSaving] = React.useState(false);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = React.useState(null);

  // Filter state
  const [filter, setFilter] = React.useState('all');

  // Snackbar (MUI) feedback for successful operations
  const [snackbar, setSnackbar] = React.useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const notify = (message, severity = 'success') =>
    setSnackbar({ open: true, message, severity });

  const closeSnackbar = () =>
    setSnackbar((s) => ({ ...s, open: false }));

  // ---- Load tasks on mount ----
  const loadTasks = React.useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await getTasks();
      setTasks(data.map(normalizeTask));
    } catch (err) {
      setLoadError(
        'Could not load tasks. Make sure the backend API is running and reachable.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ---- Handlers ----
  const handleAdd = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleFormSubmit = async (payload) => {
    setSaving(true);
    try {
      if (editingTask && editingTask.id) {
        const updated = await updateTask(editingTask.id, payload);
        setTasks((prev) =>
          prev.map((t) => (t.id === updated.id ? normalizeTask(updated) : t))
        );
        notify('Task updated successfully');
      } else {
        const created = await createTask(payload);
        setTasks((prev) => [...prev, normalizeTask(created)]);
        notify('Task created successfully');
      }
      setFormOpen(false);
      setEditingTask(null);
    } catch (err) {
      notify(
        err?.response?.data?.error || 'Something went wrong while saving.',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const updated = await updateTask(task.id, { completed: !task.completed });
      setTasks((prev) =>
        prev.map((t) => (t.id === updated.id ? normalizeTask(updated) : t))
      );
      notify(
        updated.completed ? 'Task marked complete' : 'Task marked incomplete',
        'info'
      );
    } catch (err) {
      notify('Could not update task status.', 'error');
    }
  };

  const handleDeleteRequest = (task) => setDeleteTarget(task);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteTask(deleteTarget.id);
      setTasks((prev) => prev.filter((t) => t.id !== deleteTarget.id));
      notify('Task deleted successfully', 'warning');
    } catch (err) {
      notify('Could not delete task.', 'error');
    } finally {
      setDeleteTarget(null);
    }
  };

  // ---- Derived data ----
  const total = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = total - completedCount;

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  return (
    <div className="app-shell">
      <AppNavbar onAdd={handleAdd} />

      <main className="app-main">
        <Container className="py-4">
          {/* Page heading */}
          <Row className="mb-3">
            <Col>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                My Tasks
              </Typography>
              <Typography variant="body2" className="muted">
                Add, view, edit and delete your tasks.
              </Typography>
            </Col>
          </Row>

          {/* Stats summary (Bootstrap grid) */}
          <Row className="g-3 mb-4">
            <Col xs={4}>
              <Paper elevation={1} sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h5">{total}</Typography>
                <Typography variant="caption" className="muted">
                  Total
                </Typography>
              </Paper>
            </Col>
            <Col xs={4}>
              <Paper elevation={1} sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h5" color="success.main">
                  {completedCount}
                </Typography>
                <Typography variant="caption" className="muted">
                  Completed
                </Typography>
              </Paper>
            </Col>
            <Col xs={4}>
              <Paper elevation={1} sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h5" color="warning.main">
                  {pendingCount}
                </Typography>
                <Typography variant="caption" className="muted">
                  Pending
                </Typography>
              </Paper>
            </Col>
          </Row>

          {/* Filter toggle */}
          <Box sx={{ mb: 2 }}>
            <ToggleButtonGroup
              value={filter}
              exclusive
              size="small"
              onChange={(_e, val) => val && setFilter(val)}
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="pending">Pending</ToggleButton>
              <ToggleButton value="completed">Completed</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Error banner (Bootstrap Alert) */}
          {loadError && (
            <Alert variant="danger" onClose={() => setLoadError('')} dismissible>
              {loadError}
            </Alert>
          )}

          {/* Content */}
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEdit}
              onDelete={handleDeleteRequest}
            />
          )}
        </Container>
      </main>

      <footer className="text-center py-3 muted">
        <small>Task Management Application · React/Next.js + Node/Express</small>
      </footer>

      {/* Add/Edit modal */}
      <TaskForm
        open={formOpen}
        initialTask={editingTask}
        saving={saving}
        onClose={() => {
          setFormOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleFormSubmit}
      />

      {/* Delete confirmation modal */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete task?"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This cannot be undone.`}
        confirmText="Delete"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />

      {/* Snackbar feedback (MUI) */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <MuiAlert
          onClose={closeSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </div>
  );
}
