import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Checkbox,
  Tooltip,
  Typography,
  Box,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';

import { PriorityBadge, PriorityProgress } from './PriorityIndicator';

/** Circular, on-brand completion toggle. */
function CompleteToggle({ checked, onChange }) {
  return (
    <Checkbox
      checked={checked}
      onChange={onChange}
      icon={<RadioButtonUncheckedIcon />}
      checkedIcon={<CheckCircleRoundedIcon />}
      sx={{
        color: '#C2CCC7',
        '&.Mui-checked': { color: 'success.main' },
      }}
      inputProps={{ 'aria-label': 'toggle complete' }}
    />
  );
}

/**
 * Responsive task list.
 *  - Desktop/tablet: Material UI Table ("Use Material UI table for the task list").
 *  - Mobile: stacked cards.
 * Rows animate in with a short staggered rise on load.
 */
export default function TaskList({ tasks, onToggleComplete, onEdit, onDelete }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (!tasks.length) {
    return (
      <div className="empty-state rise-in">
        <div className="empty-mark">
          <ChecklistRoundedIcon fontSize="large" />
        </div>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Nothing here yet
        </Typography>
        <Typography variant="body2" className="muted">
          Add your first task with the <b>New task</b> button to get rolling.
        </Typography>
      </div>
    );
  }

  // ---- Mobile: cards ----
  if (isMobile) {
    return (
      <Box>
        {tasks.map((task, i) => (
          <div
            key={task.id}
            style={{ animationDelay: `${i * 55}ms` }}
            className={`task-card rise-in prio-${task.priority} ${
              task.completed ? 'task-completed row-completed' : ''
            }`}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.5 }}>
              <CompleteToggle
                checked={task.completed}
                onChange={() => onToggleComplete(task)}
              />
              <Box sx={{ flex: 1, minWidth: 0, pt: 0.75 }}>
                <Box
                  sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}
                >
                  <Typography className="task-title">{task.title}</Typography>
                  <PriorityBadge priority={task.priority} />
                </Box>
                {task.description && (
                  <Typography variant="body2" className="muted" sx={{ mt: 0.4 }}>
                    {task.description}
                  </Typography>
                )}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5, mt: 0.5 }}>
                  <IconButton size="small" color="secondary" onClick={() => onEdit(task)} aria-label="edit">
                    <EditOutlinedIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error" onClick={() => onDelete(task)} aria-label="delete">
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Box>
          </div>
        ))}
      </Box>
    );
  }

  // ---- Desktop / tablet: MUI Table ----
  return (
    <div className="task-table-wrap rise-in">
      <TableContainer>
        <Table aria-label="tasks table">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox" />
              <TableCell>Task</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell align="center" sx={{ width: 140 }}>
                Level
              </TableCell>
              <TableCell align="right" sx={{ width: 110 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.map((task, i) => (
              <TableRow
                key={task.id}
                hover
                className={`rise-in ${task.completed ? 'task-completed row-completed' : ''}`}
                style={{ animationDelay: `${i * 55}ms` }}
              >
                <TableCell padding="checkbox">
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <span className={`prio-rail prio-${task.priority}`} />
                    <Tooltip title={task.completed ? 'Mark active' : 'Mark done'}>
                      <span>
                        <CompleteToggle
                          checked={task.completed}
                          onChange={() => onToggleComplete(task)}
                        />
                      </span>
                    </Tooltip>
                  </Box>
                </TableCell>

                <TableCell sx={{ py: 1.6 }}>
                  <Typography className="task-title">{task.title}</Typography>
                  {task.description && (
                    <Typography
                      variant="body2"
                      className="muted"
                      sx={{
                        mt: 0.3,
                        maxWidth: 460,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {task.description}
                    </Typography>
                  )}
                </TableCell>

                <TableCell>
                  <PriorityBadge priority={task.priority} />
                </TableCell>

                <TableCell align="center">
                  <PriorityProgress priority={task.priority} />
                </TableCell>

                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton color="secondary" onClick={() => onEdit(task)} aria-label="edit">
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton color="error" onClick={() => onDelete(task)} aria-label="delete">
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
