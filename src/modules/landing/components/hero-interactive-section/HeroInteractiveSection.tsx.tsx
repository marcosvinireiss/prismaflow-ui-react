import {
    Box,
    Button,
    Chip,
    Container,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";
import {
    buildWhatsAppUrl,
    FOUNDERS_TOTAL_SLOTS,
    LAUNCH_YEAR,
} from "../../services/leadService";
import Step0DailyOverview from "./Step0DailyOverview";
import Step1PrescriptionMatrix from "./Step1PrescriptionMatrix";
import Step2SaleAndCarnet from "./Step2SaleAndCarnet";
import Step3CashAndAfterSales from "./Step3CashAndAfterSales";

const SIMULATION_STEPS = [
    { index: 0, shortLabel: "0. Loja hoje" },
    { index: 1, shortLabel: "1. Receita" },
    { index: 2, shortLabel: "2. Venda e Carnê" },
    { index: 3, shortLabel: "3. Caixa e Retorno" },
];

export default function HeroInteractiveSection() {
    const [activeStep, setActiveStep] = useState(0);

    const handleScrollToForm = () => {
        const el = document.querySelector("#cadastro");
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <Box
            component="section"
            sx={(theme) => ({
                pt: { xs: 4, sm: 6, md: 8 },
                pb: { xs: 6, sm: 8, md: 10 },
                background:
                    theme.palette.mode === "dark"
                        ? "radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.14), transparent 60%)"
                        : "radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.07), transparent 60%)",
            })}
        >
            <Container maxWidth="lg">
                {/* Faixa 1: Copy Editorial Direta de Balcão */}
                <Stack
                    spacing={{ xs: 2.25, md: 2.75 }}
                    alignItems={{ xs: "flex-start", md: "center" }}
                    textAlign={{ xs: "left", md: "center" }}
                    maxWidth={820}
                    mx="auto"
                    mb={{ xs: 4.5, md: 6 }}
                >
                    <Chip
                        label={`Lançamento ${LAUNCH_YEAR} •  Desconto vitalício para as ${FOUNDERS_TOTAL_SLOTS} primeiras óticas`}
                        size="small"
                        sx={{
                            height: "auto",
                            py: 0.6,
                            px: 0.75,
                            bgcolor: "primary.50",
                            color: "primary.main",
                            border: "1px solid",
                            borderColor: "primary.200",
                            fontWeight: 600,
                            "& .MuiChip-label": {
                                whiteSpace: "normal",
                                lineHeight: 1.35,
                            },
                        }}
                    />

                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: "1.95rem", sm: "2.65rem", md: "3.21rem" },
                            fontWeight: 800,
                            lineHeight: 1.12,
                            letterSpacing: "-0.03em",
                        }}
                    >
                        O sistema da sua ótica. Sem pagar caro por{" "}
                        <Box component="span" sx={{ color: "primary.main" }}>
                            funções que ninguém usa.
                        </Box>
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{
                            fontSize: { xs: "0.98rem", sm: "1.08rem", md: "1.15rem" },
                            lineHeight: 1.6,
                            maxWidth: 760,
                        }}
                    >
                        Controle vendas no balcão, fichas de receita, pagamentos atrasados,
                         carnê pronto para imprimir e o caixa
                        da loja sem planilhas e sem dor de cabeça.
                    </Typography>

                    {/* CTAs Mobile-First */}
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
                                fontWeight: 700,
                                fontSize: "0.95rem",
                            }}
                        >
                            Garantir minha vaga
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
                            Tirar dúvida no WhatsApp
                        </Button>
                    </Stack>

                    {/* Micro-garantias */}
                    <Stack
                        direction="row"
                        flexWrap="wrap"
                        justifyContent={{ xs: "flex-start", md: "center" }}
                        gap={{ xs: 1.5, sm: 3 }}
                        pt={0.5}
                    >
                        {[
                            "Sem fidelidade",
                            "Funciona no celular e computador",
                            "Feito para óticas enxutas",
                        ].map((item) => (
                            <Stack
                                key={item}
                                direction="row"
                                alignItems="center"
                                spacing={0.65}
                            >
                                <CheckCircle2 size={15} color="#16a34a" strokeWidth={2.2} />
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

                {/* Faixa 2: Simulador Guiado em Largura Total */}
                <Box id="simulador">
                    <Paper
                        elevation={0}
                        sx={(theme) => ({
                            borderRadius: { xs: 2.5, md: 3 },
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: "background.paper",
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            // Altura fixa no mobile (um pouco menor que a viewport) e altura fixa estável no desktop
                            height: { xs: "calc(100svh - 96px)", sm: "auto", md: 500 },
                            minHeight: { xs: 510, sm: 440, md: 500 },
                            maxHeight: { xs: 620, sm: "none", md: 500 },
                            boxShadow:
                                theme.palette.mode === "dark"
                                    ? "0 24px 48px rgba(0, 0, 0, 0.45)"
                                    : "0 20px 44px rgba(15, 23, 42, 0.07)",
                        })}
                    >
                        {/* Barra Superior do Simulador + Navegação das Etapas */}
                        <Box
                            sx={{
                                px: { xs: 1.75, sm: 3 },
                                py: { xs: 1.25, sm: 1.5 },
                                borderBottom: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.default",
                                display: "flex",
                                flexDirection: { xs: "column", md: "row" },
                                alignItems: { xs: "stretch", md: "center" },
                                justifyContent: "space-between",
                                gap: { xs: 1, md: 1.5 },
                                flexShrink: 0,
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Stack direction="row" spacing={0.65}>
                                    <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#ef4444" }} />
                                    <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#f59e0b" }} />
                                    <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#22c55e" }} />
                                </Stack>
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    color="text.secondary"
                                    sx={{ pl: 0.5 }}
                                >
                                    Teste o fluxo do balcão em 3 cliques
                                </Typography>
                            </Stack>

                            {/* 2 linhas no mobile (2x2), linha única no desktop */}
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "repeat(2, 1fr)",
                                        sm: "repeat(4, auto)",
                                    },
                                    gap: 0.75,
                                }}
                            >
                                {SIMULATION_STEPS.map((step) => {
                                    const isCurrent = activeStep === step.index;
                                    const isDone = activeStep > step.index;
                                    return (
                                        <Box
                                            key={step.index}
                                            onClick={() => setActiveStep(step.index)}
                                            sx={(theme) => ({
                                                px: { xs: 1.25, sm: 1.5 },
                                                py: { xs: 0.55, sm: 0.65 },
                                                borderRadius: 1.5,
                                                cursor: "pointer",
                                                textAlign: { xs: "center", sm: "left" },
                                                fontSize: { xs: "0.72rem", sm: "0.75rem" },
                                                fontWeight: isCurrent ? 700 : 500,
                                                border: "1px solid",
                                                borderColor: isCurrent
                                                    ? "primary.main"
                                                    : "divider",
                                                bgcolor: isCurrent
                                                    ? alpha(theme.palette.primary.main, 0.12)
                                                    : isDone
                                                        ? "action.hover"
                                                        : "background.paper",
                                                color: isCurrent
                                                    ? "primary.main"
                                                    : "text.secondary",
                                                transition: "all 0.15s ease",
                                            })}
                                        >
                                            {step.shortLabel}
                                        </Box>
                                    );
                                })}
                            </Box>
                        </Box>

                        {/* Área Ativa da Simulação */}
                        <Box
                            sx={{
                                p: { xs: 1.75, sm: 3, md: 3.5 },
                                flexGrow: 1,
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            {activeStep === 0 && (
                                <Step0DailyOverview
                                    onStartSimulation={() => setActiveStep(1)}
                                />
                            )}
                            {activeStep === 1 && (
                                <Step1PrescriptionMatrix
                                    onNextStep={() => setActiveStep(2)}
                                />
                            )}
                            {activeStep === 2 && (
                                <Step2SaleAndCarnet
                                    onNextStep={() => setActiveStep(3)}
                                />
                            )}
                            {activeStep === 3 && (
                                <Step3CashAndAfterSales
                                    onRestart={() => setActiveStep(0)}
                                    onReserveSlot={handleScrollToForm}
                                />
                            )}
                        </Box>
                    </Paper>
                </Box>
            </Container>
        </Box>
    );
}