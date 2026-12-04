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
import { ArrowRight, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useThemeMode from "@/context/theme/useThemeMode";
import { useRouter } from "@/routes/hooks";

const NAV_LINKS = [
    { label: "Na prática", href: "#simulador" },
    { label: "Por que existe", href: "#manifesto" },
    { label: "Vagas 2027", href: "#cadastro" },
    { label: "Quem criou", href: "#criador" },
    { label: "Dúvidas", href: "#faq" },
];

export default function LandingNavbar() {
    const theme = useTheme();
    const router = useRouter();
    const { mode, toggleMode } = useThemeMode();
    const [imgError, setImgError] = useState(false);
    const progressBarRef = useRef<HTMLDivElement | null>(null);

    const logoSrc =
        theme.palette.mode === "dark"
            ? "/images/logo_prismaflow_dark.webp"
            : "/images/logo_prismaflow.webp";

    useEffect(() => {
        setImgError(false);
    }, [theme.palette.mode]);

    useEffect(() => {
        let rafId: number;
        let lastProgress = -1;

        const syncScrollProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            const ratio =
                docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

            if (progressBarRef.current && Math.abs(ratio - lastProgress) > 0.0005) {
                progressBarRef.current.style.transform = `scaleX(${ratio})`;
                lastProgress = ratio;
            }

            rafId = requestAnimationFrame(syncScrollProgress);
        };

        rafId = requestAnimationFrame(syncScrollProgress);

        return () => cancelAnimationFrame(rafId);
    }, []);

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
                bgcolor: alpha(theme.palette.background.default, 0.88),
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
                        minHeight: { xs: 62, sm: 68 },
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    {/* Marca Oficial */}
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
                                style={{ height: 34, width: "auto", objectFit: "contain" }}
                                onError={() => setImgError(true)}
                            />
                        ) : (
                            <Typography
                                variant="h6"
                                fontWeight={800}
                                letterSpacing="-0.03em"
                                color="text.primary"
                            >
                                PrismaFlow
                            </Typography>
                        )}
                    </Box>

                    {/* Links Âncora */}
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
                                    fontSize: "0.85rem",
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
                    <Stack direction="row" alignItems="center" spacing={1}>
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
                                    <Sun size={16} strokeWidth={1.9} />
                                ) : (
                                    <Moon size={16} strokeWidth={1.9} />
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
                                fontSize: "0.85rem",
                            }}
                        >
                            Fazer login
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

            {/* Barra de Progresso de Leitura (GPU-accelerated via transform scaleX) */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    height: 2,
                    bgcolor: "transparent",
                    pointerEvents: "none",
                    overflow: "hidden",
                }}
            >
                <Box
                    ref={progressBarRef}
                    sx={{
                        width: "100%",
                        height: "100%",
                        bgcolor: "primary.main",
                        transform: "scaleX(0)",
                        transformOrigin: "left center",
                        willChange: "transform",
                    }}
                />
            </Box>
        </AppBar>
    );
}