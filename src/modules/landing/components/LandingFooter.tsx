import {
    Box,
    Button,
    Container,
    Divider,
    Stack,
    Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "@/routes/hooks";
import {
    buildWhatsAppUrl,
    FOUNDER_PORTFOLIO_URL,
    LAUNCH_YEAR,
} from "../services/leadService";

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
                py: { xs: 4, sm: 5 },
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "background.default",
            }}
        >
            <Container maxWidth="lg">
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", md: "center" }}
                    spacing={3}
                >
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
                                <Typography variant="h6" fontWeight={800}>
                                    PrismaFlow
                                </Typography>
                            )}
                        </Box>

                        <Typography variant="body2" color="text.secondary" maxWidth={380}>
                            Feito dentro da rotina real de uma ótica para simplificar
                            receitas, vendas, crediário e caixa.
                        </Typography>
                    </Stack>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        alignItems={{ xs: "stretch", sm: "center" }}
                        spacing={1.25}
                        sx={{ width: { xs: "100%", sm: "auto" } }}
                    >
                        <Button
                            size="small"
                            variant="text"
                            onClick={() => router.push("/login")}
                            sx={{ color: "text.secondary", fontWeight: 500 }}
                        >
                            Fazer Login
                        </Button>

                        <Button
                            component="a"
                            href={FOUNDER_PORTFOLIO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="small"
                            variant="text"
                            endIcon={<ArrowUpRight size={14} />}
                            sx={{ color: "text.secondary", fontWeight: 500 }}
                        >
                            Portfólio do criador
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
                        Desenvolvido por Marcos Vinícius • São Luís, MA.
                    </Typography>
                </Stack>
            </Container>
        </Box>
    );
}