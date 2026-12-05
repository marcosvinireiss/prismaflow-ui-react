import {
    Box,
    Button,
    Chip,
    Fade,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import {
    AlertCircle,
    ArrowDownRight,
    Cake,
    FileWarning,
    Play,
} from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

type Step0DailyOverviewProps = {
    onStartSimulation: () => void;
};

const DAILY_ALERTS = [
    {
        icon: AlertCircle,
        label: "Crediário hoje",
        numericValue: 3,
        suffix: " parcelas",
        detail: "R$ 540,00 a receber",
        color: "warning" as const,
    },
    {
        icon: ArrowDownRight,
        label: "Despesas do dia",
        numericValue: 320,
        prefix: "R$ ",
        decimals: 2,
        detail: "2 contas agendadas",
        color: "error" as const,
    },
    {
        icon: FileWarning,
        label: "Receitas vencidas",
        numericValue: 5,
        suffix: " clientes",
        detail: "Chamar no WhatsApp",
        color: "primary" as const,
    },
    {
        icon: Cake,
        label: "Aniversariantes",
        numericValue: 2,
        suffix: " hoje",
        detail: "Enviar parabéns",
        color: "success" as const,
    },
];

export default function Step0DailyOverview({
    onStartSimulation,
}: Step0DailyOverviewProps) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flexGrow: 1,
                gap: { xs: 1.25, md: 2 },
            }}
        >
            {/* Grupo 1: Cabeçalho */}
            <Fade in timeout={550}>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={0.75}
                >
                    <Box>
                        <Typography
                            variant="subtitle1"
                            fontWeight={700}
                            sx={{ fontSize: { xs: "0.92rem", sm: "1.05rem" }, lineHeight: 1.25 }}
                        >
                            Resumo da sua loja ao abrir o sistema
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" }, lineHeight: 1.4 }}
                        >
                            O que você anotava em caderno ou guardava de cabeça já aparece
                            organizado na tela inicial.
                        </Typography>
                    </Box>

                    <Chip
                        label="Visão inicial"
                        size="small"
                        variant="outlined"
                        sx={{
                            fontWeight: 600,
                            display: { xs: "none", sm: "inline-flex" },
                            flexShrink: 0,
                        }}
                    />
                </Stack>
            </Fade>

            {/* Grupo 2: Conteúdo Principal Centralizado no Desktop */}
            <Box
                sx={{
                    flexGrow: 1,
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <Grid container spacing={{ xs: 1.1, sm: 2 }} sx={{ width: "100%" }}>
                    {DAILY_ALERTS.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <Grid key={item.label} size={{ xs: 6, md: 3 }}>
                                <Fade
                                    in
                                    timeout={550}
                                    style={{ transitionDelay: `${200 + idx * 140}ms` }}
                                >
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: { xs: 1.25, sm: 2 },
                                            height: "100%",
                                            borderRadius: 2,
                                            border: "1px solid",
                                            borderColor: "divider",
                                            bgcolor: "background.default",
                                        }}
                                    >
                                        <Stack
                                            direction="row"
                                            alignItems="flex-start"
                                            justifyContent="space-between"
                                            mb={{ xs: 0.6, sm: 1.25 }}
                                            spacing={0.5}
                                        >
                                            <Typography
                                                variant="caption"
                                                fontWeight={600}
                                                color="text.secondary"
                                                sx={{
                                                    fontSize: { xs: "0.68rem", sm: "0.75rem" },
                                                    lineHeight: 1.25,
                                                }}
                                            >
                                                {item.label}
                                            </Typography>
                                            <Box
                                                sx={{
                                                    width: { xs: 22, sm: 28 },
                                                    height: { xs: 22, sm: 28 },
                                                    borderRadius: 1.5,
                                                    bgcolor: `${item.color}.50`,
                                                    color: `${item.color}.main`,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    flexShrink: 0,
                                                }}
                                            >
                                                <Icon size={13} />
                                            </Box>
                                        </Stack>

                                        <Typography
                                            variant="h6"
                                            fontWeight={800}
                                            sx={{
                                                fontVariantNumeric: "tabular-nums",
                                                fontSize: { xs: "0.95rem", sm: "1.2rem" },
                                                lineHeight: 1.2,
                                            }}
                                        >
                                            <AnimatedNumber
                                                value={item.numericValue}
                                                prefix={item.prefix}
                                                suffix={item.suffix}
                                                decimals={item.decimals ?? 0}
                                                duration={1200}
                                            />
                                        </Typography>

                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                            sx={{
                                                mt: 0.35,
                                                fontSize: { xs: "0.66rem", sm: "0.75rem" },
                                                lineHeight: 1.3,
                                            }}
                                        >
                                            {item.detail}
                                        </Typography>
                                    </Paper>
                                </Fade>
                            </Grid>
                        );
                    })}
                </Grid>
            </Box>

            {/* Grupo 3: Barra de Ação Ancorada no Bottom */}
            <Fade in timeout={550} style={{ transitionDelay: "720ms" }}>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    alignItems={{ xs: "stretch", sm: "center" }}
                    justifyContent="space-between"
                    spacing={{ xs: 1, sm: 2 }}
                    sx={{
                        p: { xs: 1.35, sm: 1.75 },
                        borderRadius: 2,
                        border: "1px dashed",
                        borderColor: "primary.200",
                        bgcolor: "primary.50",
                        flexShrink: 0,
                    }}
                >
                    <Typography
                        variant="body2"
                        fontWeight={500}
                        color="text.primary"
                        sx={{ fontSize: { xs: "0.76rem", sm: "0.875rem" }, lineHeight: 1.35 }}
                    >
                        Cliente chegou no balcão com receita nova. Veja o atendimento em
                        segundos:
                    </Typography>

                    <Button
                        variant="contained"
                        size="medium"
                        startIcon={<Play size={15} fill="currentColor" />}
                        onClick={onStartSimulation}
                        sx={{
                            fontWeight: 700,
                            px: 3,
                            py: { xs: 0.95, sm: 0.9 },
                            flexShrink: 0,
                        }}
                    >
                        Iniciar simulação
                    </Button>
                </Stack>
            </Fade>
        </Box>
    );
}