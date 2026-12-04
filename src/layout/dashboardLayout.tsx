import { Box, CssBaseline } from "@mui/material";
import { useState } from "react";
import Header from "./components/Header";
import Sidebar, { SIDEBAR_WIDTH } from "@/layout/components/sidebar/Sidebar";
import { navData } from "@/routes/nav-config";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleSidebar = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <Box
      id="dashboardlayout"
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        bgcolor: "background.default",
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
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          pl: { xs: 0, md: `${SIDEBAR_WIDTH}px` },
          transition: "padding-left 0.25s ease",
        }}
      >
        <Header onToggleSidebar={handleToggleSidebar} />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3 },
            width: "100%",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}