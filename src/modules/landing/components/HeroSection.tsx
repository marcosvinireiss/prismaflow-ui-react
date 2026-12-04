// src/modules/landing/components/HeroSection.tsx

import {
    Box,
    Button,
    Chip,
    Container,
    Divider,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
    ArrowRight,
    CheckCircle2,
    MessageCircle,
    Sparkles,
    Eye,
    Receipt,
} from "lucide-react";
import {
    buildWhatsAppUrl,
    FOUNDERS_TOTAL_SLOTS,
    LAUNCH_YEAR,
} from "../services/leadService";

export default function HeroSection() {
    const handleScrollToForm = () => {
        const el = document.querySelector("#cadastro");
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <Box
            component="section"
            sx={(theme) => ({
                position: "relative",
                pt: { xs: 6, md: 10 },
                pb: { xs: 8, md: 12 },
                background:
                    theme.palette.mode === "dark"
                        ? "radial-gradient(circle at 75% 20%, rgba(59, 130, 246, 0.14), transparent 55%)"
                        : "radial-gradient(circle at 75% 20%, rgba(37, 99, 235, 0.08), transparent 55%)",
            })}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
                    {/* Coluna Esquerda: Proposta de Valor + CTAs */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={3} alignItems="flex-start">
                            <Chip
                                icon={<Sparkles size={14} />}
                                label={`Lançamento ${LAUNCH_YEAR} • Apenas ${FOUNDERS_TOTAL_SLOTS} vagas fundadoras`}
                                size="small"
                                sx={{
                                    bgcolor: "primary.50",
                                    color: "primary.main",
                                    border: "1px solid",
                                    borderColor: "primary.200",
                                    fontWeight: 600,
                                    px: 0.75,
                                    "& .MuiChip-icon": { color: "primary.main" },
                                }}
                            />

                            <Typography
                                variant="h1"
                                sx={{
                                    fontSize: { xs: "2rem", sm: "2.5rem", md: "2.85rem" },
                                    fontWeight: 800,
                                    lineHeight: 1.15,
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                Sua ótica organizada sem pagar caro por{" "}
                                <Box component="span" sx={{ color: "primary.main" }}>
                                    sistemas complexos
                                </Box>{" "}
                                que ninguém usa.
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{
                                    fontSize: { xs: "1rem", md: "1.08rem" },
                                    lineHeight: 1.65,
                                    maxWidth: 540,
                                }}
                            >
                                Receitas oftalmológicas, vendas no balcão, crediário próprio com
                                impressão de carnê A4 e controle financeiro em uma interface leve.
                                Feito sob medida para óticas de pequeno e médio porte.
                            </Typography>

                            {/* Botões de Ação */}
                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                spacing={1.5}
                                sx={{ width: { xs: "100%", sm: "auto" }, pt: 0.5 }}
                            >
                                <Button
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowRight size={18} />}
                                    onClick={handleScrollToForm}
                                    sx={{
                                        py: 1.35,
                                        px: 3,
                                        fontWeight: 600,
                                        fontSize: "0.95rem",
                                    }}
                                >
                                    Quero desconto vitalício
                                </Button>

                                <Button
                                    component="a"
                                    href={buildWhatsAppUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="outlined"
                                    size="large"
                                    startIcon={<MessageCircle size={18} />}
                                    sx={{
                                        py: 1.35,
                                        px: 2.75,
                                        fontWeight: 600,
                                        fontSize: "0.95rem",
                                        bgcolor: "background.paper",
                                    }}
                                >
                                    Falar no WhatsApp
                                </Button>
                            </Stack>

                            {/* Micro-garantias */}
                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                spacing={{ xs: 1, sm: 2.5 }}
                                pt={0.5}
                            >
                                {[
                                    "Sem fidelidade contratual",
                                    "100% em nuvem",
                                    "Implantação assistida",
                                ].map((item) => (
                                    <Stack
                                        key={item}
                                        direction="row"
                                        alignItems="center"
                                        spacing={0.75}
                                    >
                                        <CheckCircle2
                                            size={15}
                                            color="#16a34a"
                                            strokeWidth={2.2}
                                        />
                                        <Typography
                                            variant="caption"
                                            fontWeight={500}
                                            color="text.secondary"
                                        >
                                            {item}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Stack>
                    </Grid>

                    {/* Coluna Direita: Preview Realista da Interface PrismaFlow */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={(theme) => ({
                                p: { xs: 2, sm: 2.5 },
                                borderRadius: 3,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.paper",
                                boxShadow:
                                    theme.palette.mode === "dark"
                                        ? "0 24px 48px rgba(0, 0, 0, 0.45)"
                                        : "0 20px 44px rgba(15, 23, 42, 0.08)",
                            })}
                        >
                            {/* Barra superior simulando janela do app */}
                            <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                                pb={1.75}
                                mb={2}
                                borderBottom="1px solid"
                                borderColor="divider"
                            >
                                <Stack direction="row" alignItems="center" spacing={0.75}>
                                    <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#ef4444" }} />
                                    <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#f59e0b" }} />
                                    <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#22c55e" }} />
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        fontWeight={600}
                                        sx={{ pl: 1 }}
                                    >
                                        PrismaFlow • Receituário & Crediário
                                    </Typography>
                                </Stack>

                                <Chip
                                    label="Multifocal"
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                    sx={{ height: 22, fontSize: "0.7rem", fontWeight: 600 }}
                                />
                            </Stack>

                            {/* Card 1: Matriz Clínica OD x OE */}
                            <Box
                                sx={{
                                    p: 1.75,
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    mb: 1.75,
                                }}
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    mb={1.25}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.75}>
                                        <Eye size={15} />
                                        <Typography variant="caption" fontWeight={700}>
                                            GRAU DE LONGE • MATRIZ OD × OE
                                        </Typography>
                                    </Stack>
                                    <Typography variant="caption" color="primary.main" fontWeight={600}>
                                        Adição +2,00
                                    </Typography>
                                </Stack>

                                {/* Cabeçalho da grade */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "56px repeat(4, 1fr)",
                                        gap: 0.75,
                                        pb: 0.75,
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        textAlign: "center",
                                    }}
                                >
                                    <Box />
                                    {["Esférico", "Cilíndrico", "Eixo", "DNP"].map((col) => (
                                        <Typography
                                            key={col}
                                            variant="caption"
                                            color="text.secondary"
                                            fontWeight={600}
                                            fontSize="0.68rem"
                                        >
                                            {col}
                                        </Typography>
                                    ))}
                                </Box>

                                {/* Linha OD */}
                                <Box
                                    sx={(theme) => ({
                                        display: "grid",
                                        gridTemplateColumns: "56px repeat(4, 1fr)",
                                        gap: 0.75,
                                        py: 1,
                                        px: 0.5,
                                        mt: 0.75,
                                        borderRadius: 1.25,
                                        bgcolor: alpha(theme.palette.primary.main, 0.07),
                                        alignItems: "center",
                                        textAlign: "center",
                                        fontVariantNumeric: "tabular-nums",
                                    })}
                                >
                                    <Chip
                                        label="OD"
                                        size="small"
                                        color="primary"
                                        sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }}
                                    />
                                    <Typography variant="caption" fontWeight={700}>+1,75</Typography>
                                    <Typography variant="caption" fontWeight={600}>-0,50</Typography>
                                    <Typography variant="caption" fontWeight={600}>180°</Typography>
                                    <Typography variant="caption" fontWeight={600}>32,0</Typography>
                                </Box>

                                {/* Linha OE */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "56px repeat(4, 1fr)",
                                        gap: 0.75,
                                        py: 1,
                                        px: 0.5,
                                        mt: 0.5,
                                        borderRadius: 1.25,
                                        bgcolor: "action.hover",
                                        alignItems: "center",
                                        textAlign: "center",
                                        fontVariantNumeric: "tabular-nums",
                                    }}
                                >
                                    <Chip
                                        label="OE"
                                        size="small"
                                        variant="outlined"
                                        sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }}
                                    />
                                    <Typography variant="caption" fontWeight={700}>+2,00</Typography>
                                    <Typography variant="caption" fontWeight={600}>-0,75</Typography>
                                    <Typography variant="caption" fontWeight={600}>175°</Typography>
                                    <Typography variant="caption" fontWeight={600}>31,5</Typography>
                                </Box>
                            </Box>

                            {/* Card 2: Resumo Financeiro / Crediário */}
                            <Box
                                sx={{
                                    p: 1.75,
                                    borderRadius: 2,
                                    bgcolor: "action.hover",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    flexWrap: "wrap",
                                    gap: 1.5,
                                }}
                            >
                                <Stack direction="row" alignItems="center" spacing={1.25}>
                                    <Box
                                        sx={{
                                            width: 34,
                                            height: 34,
                                            borderRadius: 1.5,
                                            bgcolor: "success.50",
                                            color: "success.main",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <Receipt size={17} />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" fontWeight={700} display="block">
                                            Carnê Próprio • 5x sem juros
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Impressão A4 com a logo da sua ótica
                                        </Typography>
                                    </Box>
                                </Stack>

                                <Divider orientation="vertical" flexItem sx={{ display: { xs: "none", sm: "block" } }} />

                                <Box textAlign="right">
                                    <Typography variant="caption" color="text.secondary" display="block">
                                        Parcela 1/5
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                        color="success.main"
                                        sx={{ fontVariantNumeric: "tabular-nums" }}
                                    >
                                        R$ 189,00 • Paga
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}