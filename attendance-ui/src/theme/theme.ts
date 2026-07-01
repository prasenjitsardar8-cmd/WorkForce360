import { createTheme } from '@mui/material/styles';

const theme = createTheme({

  palette: {

    mode: 'light',

    primary: {
      main: '#2563eb',
    },

    secondary: {
      main: '#10b981',
    },

    background: {
      default: '#f5f7fb',
      paper: '#ffffff',
    },

  },

  shape: {
    borderRadius: 12,
  },

  typography: {

    fontFamily:
      'Inter, Roboto, sans-serif',

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 600,
    },

  },

});

export default theme;