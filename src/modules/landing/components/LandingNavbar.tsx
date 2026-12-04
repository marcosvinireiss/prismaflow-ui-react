import {
    AppBar,
    Box,
    Button,
    Container,
    IconButton,
    Stack,
    Toolbar,
    Tooltip,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { Moon, Sun, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import useThemeMode from "@/context/theme/useThemeMode";
import { useRouter } from "@/routes/hooks";

const NAV_LINKS = [
    { label: "Por que o PrismaFlow", href: "#comparativo" },
    { label: "Funcionalidades", href: "#funcionalidades" },
    { label: "Turma Fundadora", href: "#cadastro" },
    { label: "Dúvidas", href: "#faq" },
];

export default function LandingNavbar() {
    const theme = useTheme();
    const router = useRouter();
    const { mode, toggleMode } = useThemeMode();
    const [imgError, setImgError] = useState(false);

    const logoSrc =
        theme.palette.mode === "dark"
            ? "/images/logo_prismaflow_dark.webp"
            : "/images/logo_prismaflow.webp";

    useEffect(() => {
        setImgError(false);
    }, [theme.palette.mode]);

    const handleScrollTo = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                bgcolor: alpha(theme.palette.background.default, 0.85),
                backdropFilter: "blur(10px)",
                borderBottom: "1px solid",
                borderColor: "divider",
                color: "text.primary",
            }}
        >
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{
                        minHeight: { xs: 64, sm: 70 },
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    {/* Logo Oficial */}
                    <Box
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            cursor: "pointer",
                            userSelect: "none",
                        }}
                    >
                        {!imgError ? (
                            <img
                                src={logoSrc}
                                alt="PrismaFlow"
                                style={{ height: 36, width: "auto", objectFit: "contain" }}
                                onError={() => setImgError(true)}
                            />
                        ) : (
                            <Typography variant="h6" fontWeight={700} color="text.primary">
                                PrismaFlow
                            </Typography>
                        )}
                    </Box>

                    {/* Links Âncora (Desktop) */}
                    <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ display: { xs: "none", md: "flex" } }}
                    >
                        {NAV_LINKS.map((link) => (
                            <Button
                                key={link.href}
                                size="small"
                                onClick={() => handleScrollTo(link.href)}
                                sx={{
                                    color: "text.secondary",
                                    fontWeight: 500,
                                    px: 1.5,
                                    "&:hover": {
                                        color: "text.primary",
                                        bgcolor: "action.hover",
                                    },
                                }}
                            >
                                {link.label}
                            </Button>
                        ))}
                    </Stack>

                    {/* Ações à Direita */}
                    <Stack direction="row" alignItems="center" spacing={1.25}>
                        <Tooltip title={mode === "light" ? "Modo escuro" : "Modo claro"}>
                            <IconButton
                                size="small"
                                onClick={toggleMode}
                                aria-label="Alternar tema"
                                sx={{
                                    width: 34,
                                    height: 34,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.paper",
                                }}
                            >
                                {mode === "dark" ? (
                                    <Sun size={17} strokeWidth={1.9} />
                                ) : (
                                    <Moon size={17} strokeWidth={1.9} />
                                )}
                            </IconButton>
                        </Tooltip>

                        <Button
                            size="small"
                            variant="text"
                            onClick={() => router.push("/login")}
                            sx={{
                                display: { xs: "none", sm: "inline-flex" },
                                color: "text.secondary",
                                fontWeight: 500,
                            }}
                        >
                            Já sou cliente
                        </Button>

                        <Button
                            size="small"
                            variant="contained"
                            endIcon={<ArrowRight size={15} />}
                            onClick={() => handleScrollTo("#cadastro")}
                            sx={{ fontWeight: 600, px: 2 }}
                        >
                            Garantir vaga
                        </Button>
                    </Stack>
                </Toolbar>
            </Container>
        </AppBar>
    );
}