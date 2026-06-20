import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Each priority maps to a brand color + a fill value, driving both the
// pill badge and the slim progress bar (covers "progress bars or badges
// for task priority").
const META = {
  high: { color: '#E2613A', tint: '#FBE7DE', value: 100, label: 'High' },
  medium: { color: '#D98A2B', tint: '#FAEFDC', value: 62, label: 'Medium' },
  low: { color: '#2E8B6A', tint: '#DDF0E7', value: 32, label: 'Low' },
};

/** Pill badge form. */
export function PriorityBadge({ priority }) {
  const m = META[priority] || META.medium;
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.6,
        px: 1.1,
        py: 0.35,
        borderRadius: 2,
        bgcolor: m.tint,
        color: m.color,
        fontWeight: 700,
        fontSize: '0.72rem',
        lineHeight: 1,
      }}
    >
      <Box
        component="span"
        sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: m.color }}
      />
      {m.label}
    </Box>
  );
}

/** Slim labelled progress-bar form. */
export function PriorityProgress({ priority }) {
  const m = META[priority] || META.medium;
  return (
    <Box sx={{ minWidth: 96 }}>
      <Typography
        sx={{
          fontSize: '0.68rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: m.color,
          mb: 0.5,
        }}
      >
        {m.label}
      </Typography>
      <Box sx={{ height: 6, borderRadius: 3, bgcolor: m.tint, overflow: 'hidden' }}>
        <Box
          sx={{
            width: `${m.value}%`,
            height: '100%',
            borderRadius: 3,
            bgcolor: m.color,
            transition: 'width 0.6s cubic-bezier(0.22,1,0.36,1)',
          }}
        />
      </Box>
    </Box>
  );
}

export default PriorityBadge;
