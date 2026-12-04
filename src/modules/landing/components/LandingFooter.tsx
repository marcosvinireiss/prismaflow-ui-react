import {
    Box,
    Button,
    Container,
    Divider,
    Stack,
    Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { MessageCircle, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "@/routes/hooks";
import { buildWhatsAppUrl, LAUNCH_YEAR } from "../services/leadService";

export default function LandingFooter() {
    const theme = useTheme();
    const router = useRouter();
    const [imgError, setImgError] = useState(false);

    const logoSrc =
        theme.palette.mode === "dark"
            ? "/images/logo_prismaflow_dark.webp"
            : "/images/logo_prismaflow.webp";

    useEffect(() => {
        setImgError(false);
    }, [theme.palette.mode]);

    return (
        <Box
            component="footer"
            sx={{
                mt: "auto",
                py: { xs: 5, md: 6 },
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Container maxWidth="lg">
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", md: "center" }}
                    spacing={3}
                >
                    {/* Marca e Descrição */}
                    <Stack spacing={1}>
                        <Box
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            sx={{ cursor: "pointer", display: "inline-flex" }}
                        >
                            {!imgError ? (
                                <img
                                    src={logoSrc}
                                    alt="PrismaFlow"
                                    style={{ height: 32, width: "auto", objectFit: "contain" }}
                                    onError={() => setImgError(true)}
                                />
                            ) : (
                                <Typography variant="h6" fontWeight={700}>
                                    PrismaFlow
                                </Typography>
                            )}
                        </Box>

                        <Typography variant="body2" color="text.secondary" maxWidth={380}>
                            Gestão óptica simples, rápida e acessível para óticas de pequeno e
                            médio porte.
                        </Typography>
                    </Stack>

                    {/* Links Rápidos */}
                    <Stack
                        direction="row"
                        flexWrap="wrap"
                        alignItems="center"
                        gap={1.5}
                    >
                        <Button
                            size="small"
                            variant="text"
                            onClick={() => router.push("/")}
                            sx={{ color: "text.secondary", fontWeight: 500 }}
                        >
                            Acessar sistema
                        </Button>

                        <Button
                            component="a"
                            href={buildWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="small"
                            variant="outlined"
                            startIcon={<MessageCircle size={15} />}
                            sx={{ fontWeight: 600 }}
                        >
                            WhatsApp Comercial
                        </Button>

                        <Button
                            size="small"
                            variant="text"
                            endIcon={<ArrowUp size={15} />}
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            sx={{ color: "text.secondary" }}
                        >
                            Topo
                        </Button>
                    </Stack>
                </Stack>

                <Divider sx={{ my: 3 }} />

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={1}
                >
                    <Typography variant="caption" color="text.secondary">
                        © {new Date().getFullYear()} PrismaFlow • Lançamento Oficial{" "}
                        {LAUNCH_YEAR}. Todos os direitos reservados.
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                        Desenvolvido para óticas que valorizam agilidade e clareza.
                    </Typography>
                </Stack>
            </Container>
        </Box>
    );
}