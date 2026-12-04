import React from "react";
import { Box, CssBaseline } from "@mui/material";

type LandingLayoutProps = {
    children: React.ReactNode;
};

export default function LandingLayout({ children }: LandingLayoutProps) {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100%",
                overflowX: "hidden",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
                color: "text.primary",
                scrollBehavior: "smooth",
            }}
        >
            <CssBaseline />
            {children}
        </Box>
    );
}