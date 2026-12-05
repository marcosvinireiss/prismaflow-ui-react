import {
    Box,
    Button,
    Chip,
    Paper,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
    Award,
    Cake,
    FileClock,
    MessageCircle,
    Repeat,
    UserPlus,
    Users,
} from "lucide-react";
import type { CrmMetrics } from "../types/dashboardTypes";
import DashboardMetricCard, {
} from "./DashboardMetricCard";
import { formatCurrencyBRL } from "../../../utils/format-currency";

function formatShortDate(iso: string | null): string {
    if (!iso) return "—";
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return "—";
    return parsed.toLocaleDateString("pt-BR");
}

function buildRelationshipWhatsAppUrl(clientName: string, phone: string): string {
    const cleanDigits = phone.replace(/\D/g, "");
    const fullPhone = cleanDigits.startsWith("55")
        ? cleanDigits
        : `55${cleanDigits}`;
    const firstName = clientName.split(" ")[0] || clientName;
    const msg = encodeURIComponent(
        `Olá, ${firstName}! Tudo bem? Aqui é da ótica, passando para saber como está a adaptação com seus óculos e nos colocar à disposição!`,
    );
    return `https://wa.me/${fullPhone}?text=${msg}`;
}

type Props = {
    data: CrmMetrics | null;
    loading: boolean;
};

export default function CrmTabView({ data, loading }: Props) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    return (
        <Stack spacing={3}>
            {/* 1. KPIs de Base, Recorrência e Oportunidades */}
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
                    label="Clientes ativos na base"
                    value={String(data?.totalActiveClients ?? 0)}
                    badge={`+${data?.newClientsInPeriod ?? 0} novos`}
                    description="Total de clientes cadastrados e ativos"
                    icon={Users}
                    accent="primary"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Taxa de recompra"
                    value={`${data?.recurrenceRatePercent ?? 0}%`}
                    badge={`${data?.recurringClientsInPeriod ?? 0} recorrentes`}
                    description="Clientes do período que voltaram a comprar"
                    icon={Repeat}
                    accent="success"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Receitas vencendo (30d)"
                    value={String(data?.expiringPrescriptionsNext30Days ?? 0)}
                    description="Prescrições completando 1 ano para revisão"
                    icon={FileClock}
                    accent="warning"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Aniversariantes do mês"
                    value={String(data?.birthdaysThisMonth ?? 0)}
                    description="Oportunidade de relacionamento no WhatsApp"
                    icon={Cake}
                    accent="info"
                    loading={loading}
                />
            </Box>

            {/* 2. Top Clientes por LTV */}
            <Paper
                elevation={0}
                sx={{
                    p: 2.5,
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
                    flexWrap="wrap"
                    gap={1}
                    mb={2}
                >
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Award size={18} color={theme.palette.primary.main} />
                        <Typography variant="subtitle1" fontWeight={700}>
                            Melhores clientes no período (Ranking LTV)
                        </Typography>
                    </Stack>

                    <Stack direction="row" alignItems="center" spacing={0.75}>
                        <UserPlus size={14} color={theme.palette.text.secondary} />
                        <Typography variant="caption" color="text.secondary">
                            Ordenado por valor total comprado
                        </Typography>
                    </Stack>
                </Stack>

                {loading ? (
                    <Stack spacing={1.5}>
                        {[1, 2, 3, 4].map((i) => (
                            <Skeleton key={i} variant="rounded" height={54} />
                        ))}
                    </Stack>
                ) : (data?.topClients ?? []).length === 0 ? (
                    <Typography variant="body2" color="text.secondary" py={3}>
                        Nenhuma venda registrada para clientes neste período.
                    </Typography>
                ) : (
                    <Stack spacing={1.25}>
                        {(data?.topClients ?? []).map((client, idx) => (
                            <Box
                                key={client.clientId}
                                sx={{
                                    p: 1.75,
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
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={1.5}
                                    minWidth={0}
                                >
                                    <Chip
                                        size="small"
                                        label={`#${idx + 1}`}
                                        sx={{
                                            height: 24,
                                            fontWeight: 700,
                                            bgcolor: alpha(
                                                theme.palette.primary.main,
                                                isDark ? 0.2 : 0.1,
                                            ),
                                            color: "primary.main",
                                        }}
                                    />

                                    <Box minWidth={0}>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            color="text.primary"
                                            noWrap
                                        >
                                            {client.name}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {client.purchasesCount}{" "}
                                            {client.purchasesCount === 1
                                                ? "compra"
                                                : "compras"}{" "}
                                            • Última em{" "}
                                            {formatShortDate(client.lastPurchaseDate)}
                                        </Typography>
                                    </Box>
                                </Stack>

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
                                        {formatCurrencyBRL(client.totalSpent)}
                                    </Typography>

                                    {client.phone && (
                                        <Button
                                            component="a"
                                            href={buildRelationshipWhatsAppUrl(
                                                client.name,
                                                client.phone,
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            size="small"
                                            variant="outlined"
                                            startIcon={<MessageCircle size={14} />}
                                            sx={{ fontWeight: 600 }}
                                        >
                                            WhatsApp
                                        </Button>
                                    )}
                                </Stack>
                            </Box>
                        ))}
                    </Stack>
                )}
            </Paper>
        </Stack>
    );
}