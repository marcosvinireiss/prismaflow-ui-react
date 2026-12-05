import {
    Box,
    Chip,
    Container,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
    BellRing,
    CheckCircle2,
    FileSpreadsheet,
    ReceiptText,
    Store,
    XCircle,
    Zap,
} from "lucide-react";

const PILLARS = [
    {
        icon: FileSpreadsheet,
        title: "Receitas salvas",
        subtitle: "Graus de longe e perto prontos em segundos",
    },
    {
        icon: ReceiptText,
        title: "Carnê na hora",
        subtitle: "Parcelas impressas e alertas de vencimento",
    },
    {
        icon: Zap,
        title: "Balcão rápido",
        subtitle: "Equipe aprende a usar já no primeiro dia",
    },
    {
        icon: BellRing,
        title: "Cliente volta",
        subtitle: "Avisos de receita vencida e aniversariantes",
    },
];

const COMPARISON_ITEMS = [
    {
        topic: "Receitas",
        before: "Ficha de papel que some na gaveta ou borra com o tempo",
        after: "Histórico digital por cliente com cálculo automático de adição",
    },
    {
        topic: "Crediário",
        before: "Caderno separado para anotar quem pagou ou atrasou parcela",
        after: "Carnê A4 impresso na hora e lista de parcelas vencendo hoje",
    },
    {
        topic: "Atendimento",
        before: "Sistemas caros cheios de telas que travam o balcão",
        after: "Tela limpa e direta pensada para uma ótica enxuta",
    },
    {
        topic: "Recompra",
        before: "Esquecer de chamar o cliente quando a receita vence",
        after: "Lista pronta de receitas vencidas para chamar no WhatsApp",
    },
];

export default function ManifestoSection() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    return (
        <Box
            id="manifesto"
            component="section"
            sx={{
                py: { xs: 7, sm: 9, md: 12 },
                borderTop: "1px solid",
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Container maxWidth="lg">
                {/* 1. Cabeçalho Editorial Centralizado e Respirado */}
                <Stack
                    spacing={2}
                    alignItems={{ xs: "flex-start", md: "center" }}
                    textAlign={{ xs: "left", md: "center" }}
                    maxWidth={720}
                    mx="auto"
                    mb={{ xs: 4.5, md: 6 }}
                >
                    <Chip
                        icon={<Store size={14} />}
                        label="Por que o PrismaFlow existe"
                        size="small"
                        sx={{
                            fontWeight: 600,
                            bgcolor: alpha(theme.palette.primary.main, isDark ? 0.16 : 0.08),
                            color: "primary.main",
                            border: "1px solid",
                            borderColor: alpha(theme.palette.primary.main, 0.25),
                        }}
                    />

                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "1.7rem", sm: "2.15rem", md: "2.5rem" },
                            fontWeight: 800,
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        Quem trabalha no balcão não tem tempo para sistema complicado.
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{
                            fontSize: { xs: "0.95rem", md: "1.1rem" },
                            lineHeight: 1.65,
                        }}
                    >
                        Feito dentro de uma ótica real de família sem telas inúteis, sem
                        mensalidade abusiva e focado no que faz o caixa girar para trazer resultados concretos.
                    </Typography>
                </Stack>

                {/* 2. Faixa de Respiro Visual: 4 Pilares Escaneáveis */}
                <Grid container spacing={2} mb={{ xs: 4, md: 5 }}>
                    {PILLARS.map(({ icon: Icon, title, subtitle }) => (
                        <Grid key={title} size={{ xs: 12, sm: 6, md: 3 }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 2.25,
                                    height: "100%",
                                    borderRadius: 2.5,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.default",
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: 1.5,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 2,
                                        bgcolor: alpha(
                                            theme.palette.primary.main,
                                            isDark ? 0.18 : 0.1
                                        ),
                                        color: "primary.main",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Icon size={18} strokeWidth={2.1} />
                                </Box>
                                <Box>
                                    <Typography
                                        variant="subtitle2"
                                        fontWeight={700}
                                        color="text.primary"
                                        lineHeight={1.3}
                                    >
                                        {title}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        sx={{ display: "block", mt: 0.4, lineHeight: 1.45 }}
                                    >
                                        {subtitle}
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>

                {/* 3. Comparativo Lado a Lado: Antes vs Com PrismaFlow */}
                <Grid container spacing={3} alignItems="stretch">
                    {/* Card Esquerdo: Rotina Antiga */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 2.5, sm: 3.5 },
                                height: "100%",
                                borderRadius: 3,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.default",
                            }}
                        >
                            <Stack direction="row" spacing={1.25} alignItems="center" mb={2.5}>
                                <Box
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: 1.5,
                                        bgcolor: alpha(
                                            theme.palette.error.main,
                                            isDark ? 0.18 : 0.1
                                        ),
                                        color: "error.main",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <XCircle size={16} />
                                </Box>
                                <Typography
                                    variant="subtitle2"
                                    fontWeight={700}
                                    color="text.secondary"
                                    sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                                >
                                    Como a maioria sofre hoje
                                </Typography>
                            </Stack>

                            <Stack spacing={2}>
                                {COMPARISON_ITEMS.map((item) => (
                                    <Box
                                        key={item.topic}
                                        sx={{
                                            p: 1.75,
                                            borderRadius: 2,
                                            bgcolor: "background.paper",
                                            border: "1px solid",
                                            borderColor: "divider",
                                        }}
                                    >
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                            color="error.main"
                                            sx={{
                                                display: "block",
                                                textTransform: "uppercase",
                                                letterSpacing: 0.5,
                                                mb: 0.35,
                                            }}
                                        >
                                            {item.topic}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            lineHeight={1.5}
                                        >
                                            {item.before}
                                        </Typography>
                                    </Box>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>

                    {/* Card Direito: Com PrismaFlow */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 2.5, sm: 3.5 },
                                height: "100%",
                                borderRadius: 3,
                                border: "1.5px solid",
                                borderColor: alpha(theme.palette.primary.main, 0.45),
                                bgcolor: alpha(
                                    theme.palette.primary.main,
                                    isDark ? 0.08 : 0.035
                                ),
                            }}
                        >
                            <Stack direction="row" spacing={1.25} alignItems="center" mb={2.5}>
                                <Box
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: 1.5,
                                        bgcolor: "primary.main",
                                        color: "#ffffff",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <CheckCircle2 size={15} />
                                </Box>
                                <Typography
                                    variant="subtitle2"
                                    fontWeight={700}
                                    color="primary.main"
                                    sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                                >
                                    Na prática com o PrismaFlow
                                </Typography>
                            </Stack>

                            <Stack spacing={2}>
                                {COMPARISON_ITEMS.map((item) => (
                                    <Box
                                        key={item.topic}
                                        sx={{
                                            p: 1.75,
                                            borderRadius: 2,
                                            bgcolor: "background.paper",
                                            border: "1px solid",
                                            borderColor: alpha(
                                                theme.palette.primary.main,
                                                0.22
                                            ),
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: 1.25,
                                        }}
                                    >
                                        <CheckCircle2
                                            size={18}
                                            color={theme.palette.primary.main}
                                            style={{ marginTop: 2, flexShrink: 0 }}
                                        />
                                        <Box>
                                            <Typography
                                                variant="caption"
                                                fontWeight={700}
                                                color="primary.main"
                                                sx={{
                                                    display: "block",
                                                    textTransform: "uppercase",
                                                    letterSpacing: 0.5,
                                                    mb: 0.35,
                                                }}
                                            >
                                                {item.topic}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.primary"
                                                fontWeight={500}
                                                lineHeight={1.5}
                                            >
                                                {item.after}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}