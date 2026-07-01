import {
  AppBar,
  Box,
  Toolbar,
  Typography,
} from '@mui/material';

import Sidebar from '../components/Sidebar';

export default function MainLayout(
  {
    children,
  }: any,
) {

  return (
    <Box
      sx={{
        display: 'flex',
      }}
    >
      <AppBar
        position="fixed"
      >
        <Toolbar>

          <Typography
            variant="h6"
          >
            Attendance Platform
          </Typography>

        </Toolbar>
      </AppBar>

      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
        }}
      >
        {children}
      </Box>

    </Box>
  );
}