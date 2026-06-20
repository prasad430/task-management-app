import * as React from 'react';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Maps each priority to a MUI color + a progress value, so we can render
// both a badge (Chip) and a progress bar (LinearProgress) — covering the
// "progress bars or badges for task priority" requirement.
const PRIORITY_META = {
  high: { color: 'error', value: 100, label: 'High' },
  medium: { color: 'warning', value: 60, label: 'Medium' },
  low: { color: 'success', value: 30, label: 'Low' },
};

/** Badge form (Chip). */
export function PriorityBadge({ priority }) {
  const meta = PRIORITY_META[priority] || PRIORITY_META.medium;
  return <Chip size="small" color={meta.color} label={meta.label} />;
}

/** Progress-bar form, with a label above it. */
export function PriorityProgress({ priority }) {
  const meta = PRIORITY_META[priority] || PRIORITY_META.medium;
  return (
    <Box sx={{ minWidth: 90 }}>
      <Typography variant="caption" className="muted">
        {meta.label}
      </Typography>
      <LinearProgress
        variant="determinate"
        color={meta.color}
        value={meta.value}
        sx={{ height: 8, borderRadius: 5 }}
      />
    </Box>
  );
}

export default PriorityBadge;
