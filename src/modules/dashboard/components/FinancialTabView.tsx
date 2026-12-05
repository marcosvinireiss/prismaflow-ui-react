import {
    Box,
    Button,
    Chip,
    Divider,
    Grid,
    LinearProgress,
    Paper,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
    AlertTriangle,
    ArrowDownRight,
    ArrowUpRight,
    CheckCircle2,
    CreditCard,
    DollarSign,
    MessageCircle,
    Percent,
} from "lucide-react";
import type { FinancialMetrics } from "../types/dashboardTypes";
import { formatCurrencyBRL } from "../../../utils/format-currency";
import DashboardMetricCard from "./DashboardMetricCard";

const PAYMENT_METHOD_LABELS: Record<string, string> = {
    PIX: "PIX",
    MONEY: "Dinheiro",
    DEBIT: "Cartão de Débito",
    CREDIT: "Cartão de Crédito",
    INSTALLMENT: "Crediário Próprio",
};

function buildCollectionWhatsAppUrl(
    clientName: string,
    phone: string,
    sequence: number,
    amount: number,
): string {
    const cleanDigits = phone.replace(/\D/g, "");
    const fullPhone = cleanDigits.startsWith("55")
        ? cleanDigits
        : `55${cleanDigits}`;
    const firstName = clientName.split(" ")[0] || clientName;
    const msg = encodeURIComponent(
        `Olá, ${firstName}! Tudo bem? Passando para lembrar da parcela ${sequence} no valor de ${formatCurrencyBRL(amount)} em aberto na ótica. Podemos confirmar o pagamento?`,
    );
    return `https://wa.me/${fullPhone}?text=${msg}`;
}

type Props = {
    data: FinancialMetrics | null;
    loading: boolean;
};

export default function FinancialTabView({ data, loading }: Props) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const billed = data?.billedRevenue ?? 0;
    const received = data?.receivedRevenue ?? 0;
    const grossProfit = data?.grossProfit ?? 0;
    const grossMargin = data?.grossMarginPercent ?? 0;
    const paidExpenses = data?.paidExpenses ?? 0;
    const scheduledExpenses = data?.scheduledExpenses ?? 0;
    const netProfit = data?.netProfit ?? 0;

    const totalMethodsAmount = (data?.byPaymentMethod ?? []).reduce(
        (acc, item) => acc + item.total,
        0,
    );

    return (
        <Stack spacing={3}>
            {/* 1. KPIs Financeiros */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        lg: "repeat(4, 1fr)",
                    },
                    gap: 2,
                }}
            >
                <DashboardMetricCard
                    label="Receita recebida (Caixa)"
                    value={formatCurrencyBRL(received)}
                    description={`Faturado no período: ${formatCurrencyBRL(billed)}`}
                    icon={ArrowUpRight}
                    accent="primary"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Lucro bruto (sobre vendas)"
                    value={formatCurrencyBRL(grossProfit)}
                    badge={`${grossMargin}% margem`}
                    description={`CMV estimado: ${formatCurrencyBRL(data?.grossCostOfGoods ?? 0)}`}
                    icon={Percent}
                    accent="info"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Despesas pagas"
                    value={formatCurrencyBRL(paidExpenses)}
                    description={`Agendadas no período: ${formatCurrencyBRL(scheduledExpenses)}`}
                    icon={ArrowDownRight}
                    accent="warning"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Saldo líquido de caixa"
                    value={formatCurrencyBRL(netProfit)}
                    description="Receita recebida menos despesas pagas"
                    icon={DollarSign}
                    accent={netProfit >= 0 ? "success" : "error"}
                    loading={loading}
                />
            </Box>

            {/* 2. Formas de Pagamento + Saúde do Crediário & Inadimplência */}
            <Grid container spacing={2.5} alignItems="stretch">
                {/* Coluna Esquerda: Formas de Pagamento & Contas a Receber */}
                <Grid size={{ xs: 12, lg: 5 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2.5,
                            height: "100%",
                            borderRadius: 2.5,
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: "background.paper",
                        }}
                    >
                        <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                            <CreditCard size={17} color={theme.palette.primary.main} />
                            <Typography variant="subtitle1" fontWeight={700}>
                                Recebimentos por forma de pagamento
                            </Typography>
                        </Stack>

                        {loading ? (
                            <Stack spacing={2}>
                                {[1, 2, 3].map((i) => (
                                    <Skeleton key={i} variant="rounded" height={36} />
                                ))}
                            </Stack>
                        ) : (data?.byPaymentMethod ?? []).length === 0 ? (
                            <Typography variant="body2" color="text.secondary" py={3}>
                                Nenhuma movimentação registrada neste período.
                            </Typography>
                        ) : (
                            <Stack spacing={2}>
                                {(data?.byPaymentMethod ?? []).map((item) => {
                                    const pct =
                                        totalMethodsAmount > 0
                                            ? Math.round(
                                                (item.total / totalMethodsAmount) * 100,
                                            )
                                            : 0;
                                    return (
                                        <Box key={item.method}>
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                mb={0.5}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={600}
                                                    color="text.primary"
                                                >
                                                    {PAYMENT_METHOD_LABELS[item.method] ??
                                                        item.method}{" "}
                                                    <Typography
                                                        component="span"
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        ({item.count}x)
                                                    </Typography>
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={700}
                                                    color="text.primary"
                                                >
                                                    {formatCurrencyBRL(item.total)}{" "}
                                                    <Typography
                                                        component="span"
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        ({pct}%)
                                                    </Typography>
                                                </Typography>
                                            </Stack>
                                            <LinearProgress
                                                variant="determinate"
                                                value={pct}
                                                sx={{
                                                    height: 6,
                                                    borderRadius: 999,
                                                    bgcolor: alpha(
                                                        theme.palette.primary.main,
                                                        isDark ? 0.16 : 0.1,
                                                    ),
                                                }}
                                            />
                                        </Box>
                                    );
                                })}
                            </Stack>
                        )}

                        <Divider sx={{ my: 2.5 }} />

                        {/* Resumo do Crediário */}
                        <Typography
                            variant="caption"
                            fontWeight={700}
                            color="text.secondary"
                            sx={{
                                display: "block",
                                textTransform: "uppercase",
                                letterSpacing: 0.5,
                                mb: 1.5,
                            }}
                        >
                            Carteira de crediário (Contas a receber)
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: 1.5,
                            }}
                        >
                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.default",
                                }}
                            >
                                <Typography variant="caption" color="text.secondary">
                                    A vencer ({data?.receivables.upcomingCount ?? 0})
                                </Typography>
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={700}
                                    color="text.primary"
                                >
                                    {formatCurrencyBRL(
                                        data?.receivables.upcomingAmount ?? 0,
                                    )}
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: alpha(theme.palette.error.main, 0.35),
                                    bgcolor: alpha(
                                        theme.palette.error.main,
                                        isDark ? 0.1 : 0.04,
                                    ),
                                }}
                            >
                                <Typography variant="caption" color="error.main">
                                    Vencido ({data?.receivables.defaultRatePercent ?? 0}%)
                                </Typography>
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={700}
                                    color="error.main"
                                >
                                    {formatCurrencyBRL(
                                        data?.receivables.overdueAmount ?? 0,
                                    )}
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                {/* Coluna Direita: Lista Acionável de Parcelas em Atraso */}
                <Grid size={{ xs: 12, lg: 7 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2.5,
                            height: "100%",
                            borderRadius: 2.5,
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: "background.paper",
                        }}
                    >
                        <Stack
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                            mb={2}
                        >
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <AlertTriangle
                                    size={17}
                                    color={theme.palette.warning.main}
                                />
                                <Typography variant="subtitle1" fontWeight={700}>
                                    Parcelas em atraso
                                </Typography>
                            </Stack>

                            <Chip
                                size="small"
                                label={`${data?.receivables.overdueCount ?? 0} em aberto`}
                                color={
                                    (data?.receivables.overdueCount ?? 0) > 0
                                        ? "warning"
                                        : "default"
                                }
                                variant="outlined"
                            />
                        </Stack>

                        {loading ? (
                            <Stack spacing={1.5}>
                                {[1, 2, 3, 4].map((i) => (
                                    <Skeleton key={i} variant="rounded" height={52} />
                                ))}
                            </Stack>
                        ) : (data?.overdueInstallments ?? []).length === 0 ? (
                            <Stack
                                alignItems="center"
                                justifyContent="center"
                                spacing={1}
                                py={5}
                                color="text.secondary"
                            >
                                <CheckCircle2
                                    size={28}
                                    color={theme.palette.success.main}
                                />
                                <Typography variant="body2" fontWeight={600}>
                                    Nenhuma parcela vencida no momento
                                </Typography>
                                <Typography variant="caption">
                                    Todas as parcelas do crediário estão em dia.
                                </Typography>
                            </Stack>
                        ) : (
                            <Stack spacing={1.25}>
                                {(data?.overdueInstallments ?? [])
                                    .slice(0, 6)
                                    .map((inst) => (
                                        <Box
                                            key={inst.id}
                                            sx={{
                                                p: 1.5,
                                                borderRadius: 2,
                                                border: "1px solid",
                                                borderColor: "divider",
                                                bgcolor: "background.default",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                gap: 1.5,
                                                flexWrap: "wrap",
                                            }}
                                        >
                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={700}
                                                    color="text.primary"
                                                    noWrap
                                                >
                                                    {inst.client.name}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Parcela {inst.sequence} •{" "}
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            color: "error.main",
                                                            fontWeight: 600,
                                                        }}
                                                    >
                                                        {inst.daysOverdue}d em atraso
                                                    </Box>
                                                </Typography>
                                            </Box>

                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                spacing={1.5}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={800}
                                                    color="text.primary"
                                                >
                                                    {formatCurrencyBRL(
                                                        inst.remainingAmount,
                                                    )}
                                                </Typography>

                                                {inst.client.phone && (
                                                    <Button
                                                        component="a"
                                                        href={buildCollectionWhatsAppUrl(
                                                            inst.client.name,
                                                            inst.client.phone,
                                                            inst.sequence,
                                                            inst.remainingAmount,
                                                        )}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        size="small"
                                                        variant="outlined"
                                                        color="success"
                                                        startIcon={
                                                            <MessageCircle size={14} />
                                                        }
                                                        sx={{ fontWeight: 600 }}
                                                    >
                                                        Cobrar
                                                    </Button>
                                                )}
                                            </Stack>
                                        </Box>
                                    ))}
                            </Stack>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Stack>
    );
}