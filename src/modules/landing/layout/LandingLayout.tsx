import React, { useEffect } from "react";
import { Box, CssBaseline, GlobalStyles } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Lenis from "lenis";

type LandingLayoutProps = {
    children: React.ReactNode;
};

export default function LandingLayout({ children }: LandingLayoutProps) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    useEffect(() => {
        const htmlEl = document.documentElement;
        htmlEl.classList.add("landing-page-active");

        const lenis = new Lenis({
            duration: 2.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.5,
        });

        let rafId: number;
        function raf(time: number) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }
        rafId = requestAnimationFrame(raf);

        // Suaviza cliques em âncoras internas (#cadastro, #simulador, etc.) via Lenis
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
            if (!anchor) return;

            const hash = anchor.getAttribute("href");
            if (!hash || hash === "#") return;

            const destination = document.querySelector(hash) as HTMLElement | null;
            if (destination) {
                e.preventDefault();
                lenis.scrollTo(destination, { offset: -72 });
            }
        };

        document.addEventListener("click", handleAnchorClick);

        return () => {
            cancelAnimationFrame(rafId);
            document.removeEventListener("click", handleAnchorClick);
            lenis.destroy();
            htmlEl.classList.remove("landing-page-active");
        };
    }, []);

    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100%",
                overflowX: "clip",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
                color: "text.primary",
            }}
        >
            <CssBaseline />

            {/* Estilização da barra de scroll aplicada APENAS quando a LP está montada */}
            <GlobalStyles
                styles={{
                    "html.landing-page-active": {
                        scrollbarWidth: "thin",
                        scrollbarColor: isDark
                            ? "#334155 #0f172a"
                            : "#cbd5e1 #f8fafc",
                    },
                    "html.landing-page-active::-webkit-scrollbar": {
                        width: "8px",
                    },
                    "html.landing-page-active::-webkit-scrollbar-track": {
                        background: isDark ? "#0f172a" : "#f8fafc",
                    },
                    "html.landing-page-active::-webkit-scrollbar-thumb": {
                        backgroundColor: isDark ? "#334155" : "#cbd5e1",
                        borderRadius: "999px",
                        border: isDark
                            ? "2px solid #0f172a"
                            : "2px solid #f8fafc",
                    },
                    "html.landing-page-active::-webkit-scrollbar-thumb:hover": {
                        backgroundColor: theme.palette.primary.main,
                    },
                }}
            />

            {children}
        </Box>
    );
}