import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Stack,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import { PRIORITIES, emptyTask, normalizeTask } from '../models/Task';

/**
 * Modal dialog used for BOTH adding and editing a task
 * (requirement: "Implement a modal dialog for adding/editing tasks
 * instead of a separate page"). Built with Material UI form controls.
 */
export default function TaskForm({ open, initialTask, onClose, onSubmit, saving }) {
  const isEdit = Boolean(initialTask && initialTask.id);
  const [form, setForm] = React.useState(emptyTask());
  const [errors, setErrors] = React.useState({});

  // Reset the form whenever the dialog opens with a (new) task.
  React.useEffect(() => {
    if (open) {
      setForm(initialTask ? normalizeTask(initialTask) : emptyTask());
      setErrors({});
    }
  }, [open, initialTask]);

  const handleChange = (field) => (event) => {
    const value =
      field === 'completed' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.title || form.title.trim() === '') {
      next.title = 'Title is required';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: form.title.trim(),
      description: (form.description || '').trim(),
      completed: form.completed,
      priority: form.priority,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        {isEdit ? 'Edit Task' : 'Add Task'}
        <IconButton onClick={onClose} size="small" aria-label="close">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Use a real form element so Enter submits (React forms requirement). */}
      <form onSubmit={handleSubmit} noValidate>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              label="Title"
              value={form.title}
              onChange={handleChange('title')}
              error={Boolean(errors.title)}
              helperText={errors.title || ' '}
              fullWidth
              required
              autoFocus
            />

            <TextField
              label="Description"
              value={form.description}
              onChange={handleChange('description')}
              fullWidth
              multiline
              minRows={3}
            />

            <FormControl fullWidth>
              <InputLabel id="priority-label">Priority</InputLabel>
              <Select
                labelId="priority-label"
                label="Priority"
                value={form.priority}
                onChange={handleChange('priority')}
              >
                {PRIORITIES.map((p) => (
                  <MenuItem key={p} value={p}>
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControlLabel
              control={
                <Checkbox
                  checked={form.completed}
                  onChange={handleChange('completed')}
                />
              }
              label="Mark as completed"
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Task'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
