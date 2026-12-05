// src/layout/components/AuthLoadingScreen.tsx
import { Box } from "@mui/material";
import { keyframes } from "@mui/system";

const pulseLogo = keyframes`
    0% {
        transform: scale(0.95);
        opacity: 0.72;
    }
    50% {
        transform: scale(1.05);
        opacity: 1;
    }
    100% {
        transform: scale(0.95);
        opacity: 0.72;
    }
`;

export default function LoadingScreen() {
    return (
        <Box
            role="status"
            aria-live="polite"
            aria-label="Carregando aplicação"
            sx={{
                minHeight: "100dvh",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                bgcolor: "background.default",
                px: 2,
            }}
        >
            <Box
                component="img"
                src="/icons/logo.png"
                alt="PrismaFlow"
                sx={{
                    width: { xs: 68, sm: 80 },
                    height: { xs: 68, sm: 80 },
                    objectFit: "contain",
                    animation: `${pulseLogo} 1.8s ease-in-out infinite`,
                    userSelect: "none",
                }}
            />
        </Box>
    );
}