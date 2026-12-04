// dashboardLayout.tsx
import { Box, CssBaseline, useTheme } from '@mui/material';
import { useState } from 'react';
import Header from './components/Header';
import Sidebar, { SIDEBAR_WIDTH } from '@/layout/components/sidebar/Sidebar';
import { navData } from '@/routes/nav-config';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleSidebar = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <Box
      id="dashboardlayout"
      sx={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        bgcolor: theme.palette.background.default,
      }}
    >
      <CssBaseline />
      <Sidebar
        navData={navData}
        openMobile={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          pl: { xs: 0, md: `${SIDEBAR_WIDTH}px` },
          transition: 'padding-left 0.3s ease',
        }}
      >
        <Header onToggleSidebar={handleToggleSidebar} />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
