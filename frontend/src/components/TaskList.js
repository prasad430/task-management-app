import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Checkbox,
  Tooltip,
  Typography,
  Box,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import { PriorityBadge, PriorityProgress } from './PriorityIndicator';

/**
 * Responsive task list.
 *  - Desktop/tablet: Material UI Table (requirement: "Use Material UI table
 *    for the task list").
 *  - Mobile: stacked cards, so the data stays readable on small screens
 *    (requirement: responsive across desktop/tablet/mobile).
 */
export default function TaskList({ tasks, onToggleComplete, onEdit, onDelete }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (!tasks.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }} className="muted">
        <Typography variant="h6">No tasks yet</Typography>
        <Typography variant="body2">
          Click “Add Task” to create your first task.
        </Typography>
      </Box>
    );
  }

  // ---- Mobile: card layout ----
  if (isMobile) {
    return (
      <Box>
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-card priority-${task.priority} ${
              task.completed ? 'task-completed task-row-completed' : ''
            }`}
          >
            <Box
              sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Checkbox
                  checked={task.completed}
                  onChange={() => onToggleComplete(task)}
                  inputProps={{ 'aria-label': 'toggle complete' }}
                />
                <Typography variant="subtitle1" className="task-title">
                  {task.title}
                </Typography>
              </Box>
              <PriorityBadge priority={task.priority} />
            </Box>

            {task.description && (
              <Typography variant="body2" className="muted" sx={{ ml: 5, mb: 1 }}>
                {task.description}
              </Typography>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
              <IconButton color="primary" onClick={() => onEdit(task)} aria-label="edit">
                <EditIcon />
              </IconButton>
              <IconButton color="error" onClick={() => onDelete(task)} aria-label="delete">
                <DeleteIcon />
              </IconButton>
            </Box>
          </div>
        ))}
      </Box>
    );
  }

  // ---- Desktop / tablet: MUI Table ----
  return (
    <TableContainer component={Paper} elevation={2}>
      <Table aria-label="tasks table">
        <TableHead>
          <TableRow sx={{ '& th': { fontWeight: 700 } }}>
            <TableCell padding="checkbox">Done</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell align="center">Progress</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => (
            <TableRow
              key={task.id}
              hover
              className={`${
                task.completed
                  ? 'task-completed task-row-completed'
                  : 'task-row-incomplete'
              }`}
            >
              <TableCell padding="checkbox">
                <Tooltip title={task.completed ? 'Mark incomplete' : 'Mark complete'}>
                  <Checkbox
                    checked={task.completed}
                    onChange={() => onToggleComplete(task)}
                    inputProps={{ 'aria-label': 'toggle complete' }}
                  />
                </Tooltip>
              </TableCell>
              <TableCell>
                <Typography className="task-title" sx={{ fontWeight: 500 }}>
                  {task.title}
                </Typography>
              </TableCell>
              <TableCell sx={{ maxWidth: 320 }}>
                <Typography variant="body2" className="muted">
                  {task.description || '—'}
                </Typography>
              </TableCell>
              <TableCell>
                <PriorityBadge priority={task.priority} />
              </TableCell>
              <TableCell align="center">
                <PriorityProgress priority={task.priority} />
              </TableCell>
              <TableCell align="right">
                <Tooltip title="Edit">
                  <IconButton color="primary" onClick={() => onEdit(task)} aria-label="edit">
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton color="error" onClick={() => onDelete(task)} aria-label="delete">
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
