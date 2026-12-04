// Painel do Dia: Mostra o que o dono da ótica não precisa mais guardar 
// de cabeça (parcelas do crediário vencendo hoje, despesas do dia, aniversariantes 
// e receitas vencidas para chamar no WhatsApp) + CTA Iniciar simulação.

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

type Step0DailyOverviewProps = {
    onStartSimulation: () => void;
};

const DAILY_ALERTS = [
    {
        icon: AlertCircle,
        label: "Crediário vencendo hoje",
        value: "3 parcelas",
        detail: "Total de R$ 540,00 para cobrar",
        color: "warning" as const,
    },
    {
        icon: ArrowDownRight,
        label: "Despesas do dia",
        value: "R$ 320,00",
        detail: "2 contas agendadas (laboratório e aluguel)",
        color: "error" as const,
    },
    {
        icon: FileWarning,
        label: "Receitas vencidas",
        value: "5 clientes",
        detail: "Prontos para chamar no WhatsApp",
        color: "primary" as const,
    },
    {
        icon: Cake,
        label: "Aniversariantes",
        value: "2 hoje",
        detail: "Envie parabéns com 1 clique",
        color: "success" as const,
    },
];

export default function Step0DailyOverview({
    onStartSimulation,
}: Step0DailyOverviewProps) {
    return (
        <Fade in timeout={350}>
            <Box>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={1.5}
                    mb={2.5}
                >
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700}>
                            Bom dia! Aqui está o resumo da sua loja hoje
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Tudo o que você costumava anotar em caderno ou tentar lembrar
                            de cabeça aparece logo ao abrir o sistema.
                        </Typography>
                    </Box>

                    <Chip
                        label="Visão inicial da loja"
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 600 }}
                    />
                </Stack>

                <Grid container spacing={2} mb={3}>
                    {DAILY_ALERTS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Grid key={item.label} size={{ xs: 12, sm: 6, md: 3 }}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2,
                                        height: "100%",
                                        borderRadius: 2,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        bgcolor: "background.default",
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        mb={1.25}
                                    >
                                        <Typography
                                            variant="caption"
                                            fontWeight={600}
                                            color="text.secondary"
                                        >
                                            {item.label}
                                        </Typography>
                                        <Box
                                            sx={{
                                                width: 28,
                                                height: 28,
                                                borderRadius: 1.5,
                                                bgcolor: `${item.color}.50`,
                                                color: `${item.color}.main`,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <Icon size={15} />
                                        </Box>
                                    </Stack>

                                    <Typography
                                        variant="h6"
                                        fontWeight={800}
                                        sx={{ fontVariantNumeric: "tabular-nums" }}
                                    >
                                        {item.value}
                                    </Typography>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        display="block"
                                        sx={{ mt: 0.5 }}
                                    >
                                        {item.detail}
                                    </Typography>
                                </Paper>
                            </Grid>
                        );
                    })}
                </Grid>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    alignItems={{ xs: "stretch", sm: "center" }}
                    justifyContent="space-between"
                    spacing={2}
                    sx={{
                        p: 2,
                        borderRadius: 2,
                        border: "1px dashed",
                        borderColor: "primary.200",
                        bgcolor: "primary.50",
                    }}
                >
                    <Typography variant="body2" fontWeight={500} color="text.primary">
                        Um cliente acabou de entrar no balcão com uma receita nova. Veja
                        como o atendimento flui em segundos:
                    </Typography>

                    <Button
                        variant="contained"
                        size="medium"
                        startIcon={<Play size={16} fill="currentColor" />}
                        onClick={onStartSimulation}
                        sx={{ fontWeight: 700, px: 3, flexShrink: 0 }}
                    >
                        Iniciar simulação
                    </Button>
                </Stack>
            </Box>
        </Fade>
    );
}