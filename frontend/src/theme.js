import { createTheme } from '@mui/material/styles';

/**
 * "Momentum" theme
 * -----------------
 * Identity: deep-teal frame, warm-neutral canvas, persimmon accent for
 * actions/high-priority, jade for completion. Display type is Bricolage
 * Grotesque; UI is Inter; numerals use Space Grotesk.
 */

const DISPLAY = '"Bricolage Grotesque", "Inter", system-ui, sans-serif';
const BODY = '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif';

const colors = {
  ground: '#ECF1EE', // light sage-gray canvas
  surface: '#FFFFFF',
  ink: '#16201E', // near-black with a green undertone
  teal: '#15605E',
  tealDeep: '#0E3B3A',
  persimmon: '#E2613A',
  jade: '#2E8B6A',
  amber: '#D98A2B',
  muted: '#67736F',
  line: '#E1E7E3',
};

const theme = createTheme({
  palette: {
    primary: { main: colors.persimmon, contrastText: '#FFFFFF' },
    secondary: { main: colors.teal, contrastText: '#FFFFFF' },
    success: { main: colors.jade },
    warning: { main: colors.amber },
    error: { main: '#D14545' },
    text: { primary: colors.ink, secondary: colors.muted },
    background: { default: colors.ground, paper: colors.surface },
    divider: colors.line,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: BODY,
    h1: { fontFamily: DISPLAY, fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontFamily: DISPLAY, fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontFamily: DISPLAY, fontWeight: 700, letterSpacing: '-0.02em' },
    h4: { fontFamily: DISPLAY, fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontFamily: DISPLAY, fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontFamily: DISPLAY, fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
    overline: { fontWeight: 700, letterSpacing: '0.14em' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${colors.line}`,
        },
        elevation1: { boxShadow: '0 1px 2px rgba(20,32,30,0.04)' },
        elevation2: { boxShadow: '0 10px 30px -18px rgba(20,32,30,0.35)' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 11, paddingInline: 18, paddingBlock: 9 },
        containedPrimary: {
          boxShadow: '0 8px 20px -10px rgba(226,97,58,0.7)',
          '&:hover': { backgroundColor: '#cf5430' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 8 },
        sizeSmall: { height: 22, fontSize: '0.72rem' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 22, border: `1px solid ${colors.line}` },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 12 } },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: colors.line },
        head: {
          color: colors.muted,
          fontFamily: BODY,
          fontWeight: 700,
          fontSize: '0.7rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          border: 'none',
          borderRadius: 9,
          color: colors.muted,
          paddingInline: 16,
          '&.Mui-selected': {
            backgroundColor: colors.surface,
            color: colors.ink,
            boxShadow: '0 2px 8px -4px rgba(20,32,30,0.4)',
            '&:hover': { backgroundColor: colors.surface },
          },
        },
      },
    },
  },
});

theme.palette.brand = colors;

export default theme;
