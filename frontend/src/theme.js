import { createTheme } from '@mui/material/styles';

// Central Material UI theme for the app.
const theme = createTheme({
  palette: {
    primary: { main: '#1565c0' },
    secondary: { main: '#7b1fa2' },
    success: { main: '#2e7d32' },
    background: { default: '#f4f6f8' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily:
      '"Roboto","Segoe UI","Helvetica Neue",Arial,sans-serif',
  },
});

export default theme;
