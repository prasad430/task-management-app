import * as React from 'react';
import { Container, Alert } from 'react-bootstrap';
import {
  Snackbar,
  Alert as MuiAlert,
  CircularProgress,
  Box,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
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

/** Time-aware greeting for the hero. */
function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

/** Completion ring: two stacked CircularProgress + centered percentage. */
function CompletionRing({ percent }) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        value={100}
        size={132}
        thickness={4.5}
        sx={{ color: '#E3E9E5' }}
      />
      <CircularProgress
        variant="determinate"
        value={percent}
        size={132}
        thickness={4.5}
        sx={{
          color: 'success.main',
          position: 'absolute',
          left: 0,
          strokeLinecap: 'round',
          '& circle': { transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)' },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography className="ring-pct" sx={{ fontSize: '2rem', lineHeight: 1 }}>
          {percent}%
        </Typography>
        <Typography sx={{ fontSize: '0.66rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'text.secondary', fontWeight: 700 }}>
          done
        </Typography>
      </Box>
    </Box>
  );
}

export default function HomePage() {
  const [tasks, setTasks] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState('');

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingTask, setEditingTask] = React.useState(null);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState(null);
  const [filter, setFilter] = React.useState('all');

  const [snackbar, setSnackbar] = React.useState({
    open: false,
    message: '',
    severity: 'success',
  });
  const notify = (message, severity = 'success') =>
    setSnackbar({ open: true, message, severity });
  const closeSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  // ---- Load ----
  const loadTasks = React.useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await getTasks();
      setTasks(data.map(normalizeTask));
    } catch (err) {
      setLoadError(
        "Can't reach the task service. Make sure the backend API is running, then refresh."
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
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? normalizeTask(updated) : t)));
        notify('Task updated');
      } else {
        const created = await createTask(payload);
        setTasks((prev) => [normalizeTask(created), ...prev]);
        notify('Task created');
      }
      setFormOpen(false);
      setEditingTask(null);
    } catch (err) {
      notify(err?.response?.data?.error || "Couldn't save the task. Try again.", 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const updated = await updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? normalizeTask(updated) : t)));
      notify(updated.completed ? 'Nice — task done' : 'Moved back to active', 'info');
    } catch (err) {
      notify("Couldn't update the task status.", 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteTask(deleteTarget.id);
      setTasks((prev) => prev.filter((t) => t.id !== deleteTarget.id));
      notify('Task deleted', 'warning');
    } catch (err) {
      notify("Couldn't delete the task.", 'error');
    } finally {
      setDeleteTarget(null);
    }
  };

  // ---- Derived ----
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const active = total - done;
  const percent = total ? Math.round((done / total) * 100) : 0;

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'done') return t.completed;
    if (filter === 'active') return !t.completed;
    return true;
  });

  const heroSub = total
    ? active === 0
      ? 'Everything is wrapped up. Enjoy the clear deck.'
      : `You've cleared ${done} of ${total}. ${active} still ${active === 1 ? 'needs' : 'need'} your attention.`
    : 'Your list is empty. Add a task and start building momentum.';

  return (
    <div className="app-shell">
      <AppNavbar onAdd={handleAdd} />

      <main className="app-main">
        <Container className="py-4" style={{ maxWidth: 940 }}>
          {/* Hero: completion ring + greeting (the page's thesis: momentum) */}
          <section className="hero rise-in">
            <CompletionRing percent={percent} />
            <div className="hero-copy">
              <p className="eyebrow">{greeting()}</p>
              <h1 className="hero-title">Let&rsquo;s make progress.</h1>
              <p className="hero-sub">{heroSub}</p>
              <div className="statline">
                <div className="stat">
                  <div className="num">{total}</div>
                  <div className="lbl">Total</div>
                </div>
                <div className="stat">
                  <div className="num is-active">{active}</div>
                  <div className="lbl">Active</div>
                </div>
                <div className="stat">
                  <div className="num is-done">{done}</div>
                  <div className="lbl">Done</div>
                </div>
              </div>
            </div>
          </section>

          {/* Toolbar: section label + segmented filter */}
          <div className="list-toolbar">
            <span className="section-label">Your tasks</span>
            <ToggleButtonGroup
              className="segmented"
              value={filter}
              exclusive
              size="small"
              onChange={(_e, val) => val && setFilter(val)}
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="active">Active</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
          </div>

          {loadError && (
            <Alert variant="danger" onClose={() => setLoadError('')} dismissible className="mb-3">
              {loadError}
            </Alert>
          )}

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 7 }}>
              <CircularProgress sx={{ color: 'secondary.main' }} />
            </Box>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEdit}
              onDelete={setDeleteTarget}
            />
          )}
        </Container>
      </main>

      <footer className="app-footer">
        Momentum · React/Next.js + Node/Express · Material UI &amp; Bootstrap
      </footer>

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

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this task?"
        message={`"${deleteTarget?.title}" will be removed for good. This can't be undone.`}
        confirmText="Delete"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />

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
          sx={{ width: '100%', borderRadius: 2, fontWeight: 600 }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </div>
  );
}
