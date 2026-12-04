import React from "react";
import { Box, CssBaseline } from "@mui/material";

type BlankLayoutProps = {
  children: React.ReactNode;
};

export default function BlankLayout({ children }: BlankLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 2, sm: 3 },
        bgcolor: "background.default",
        backgroundImage:
          'linear-gradient(160deg, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0.92) 100%), url("/images/bg_black_layout_dark.webp")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <CssBaseline />
      {children}
    </Box>
  );
}