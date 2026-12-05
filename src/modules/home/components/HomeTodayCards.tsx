// src/modules/home/components/HomeTodayCards.tsx
import {
    Alert,
    Box,
    Button,
    Card,
    CardActionArea,
    CardContent,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
    AlertCircle,
    AlertTriangle,
    ArrowUpRight,
    Cake,
    CalendarClock,
    PackageSearch,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { HomeSummary } from "@/modules/dashboard/types/dashboardTypes";
import { formatCurrencyBRL } from "@/modules/dashboard/components";

type Props = {
    summary: HomeSummary | null;
    loading: boolean;
};

export default function HomeTodayCards({ summary, loading }: Props) {
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const dueTodayCount = summary?.dueTodayInstallments.count ?? 0;
    const dueTodayAmount = summary?.dueTodayInstallments.totalAmount ?? 0;

    const overdueCount = summary?.overdueInstallments.count ?? 0;
    const overdueAmount = summary?.overdueInstallments.totalAmount ?? 0;

    const expiringCount = summary?.expiringPrescriptions7Days ?? 0;
    const birthdaysCount = summary?.birthdaysToday ?? 0;
    const lowStockCount = summary?.lowStockProductsCount ?? 0;

    const cards = [
        {
            label: "Parcelas vencendo hoje",
            value: String(dueTodayCount),
            description:
                dueTodayCount > 0
                    ? `Total previsto: ${formatCurrencyBRL(dueTodayAmount)}`
                    : "Nenhuma parcela vence hoje",
            icon: CalendarClock,
            accentColor: theme.palette.info.main,
            highlight: dueTodayCount > 0,
            onClick: () => navigate("/payments"),
        },
        {
            label: "Parcelas em atraso",
            value: String(overdueCount),
            description:
                overdueCount > 0
                    ? `Em aberto: ${formatCurrencyBRL(overdueAmount)}`
                    : "Crediário sem atrasos pendentes",
            icon: AlertCircle,
            accentColor: theme.palette.error.main,
            highlight: overdueCount > 0,
            onClick: () => navigate("/payments"),
        },
        {
            label: "Receitas a vencer (7 dias)",
            value: String(expiringCount),
            description:
                expiringCount === 1
                    ? "1 prescrição próxima da revisão"
                    : "Prescrições vencendo nos próximos 7 dias",
            icon: AlertTriangle,
            accentColor: theme.palette.warning.main,
            highlight: expiringCount > 0,
            onClick: () => navigate("/expiring-prescriptions"),
        },
        {
            label: "Aniversariantes de hoje",
            value: String(birthdaysCount),
            description:
                birthdaysCount === 1
                    ? "1 cliente fazendo aniversário hoje"
                    : "Clientes fazendo aniversário hoje",
            icon: Cake,
            accentColor: theme.palette.primary.main,
            highlight: birthdaysCount > 0,
            onClick: () => navigate("/clients-birthday"),
        },
    ];

    return (
        <Stack spacing={2}>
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
                {cards.map((card) => {
                    const Icon = card.icon;
                    const isActive = !loading && card.highlight;

                    return (
                        <Card
                            key={card.label}
                            elevation={0}
                            sx={{
                                borderRadius: 2.5,
                                border: "1px solid",
                                borderColor: isActive
                                    ? alpha(card.accentColor, 0.45)
                                    : "divider",
                                bgcolor: "background.paper",
                                transition:
                                    "border-color 0.2s ease, background-color 0.2s ease",
                                "&:hover": {
                                    borderColor: card.accentColor,
                                    bgcolor: alpha(
                                        card.accentColor,
                                        isDark ? 0.06 : 0.025,
                                    ),
                                },
                            }}
                        >
                            <CardActionArea
                                onClick={card.onClick}
                                sx={{ height: "100%" }}
                            >
                                <CardContent
                                    sx={{ p: 2.25, "&:last-child": { pb: 2.25 } }}
                                >
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        spacing={1}
                                        mb={1.5}
                                    >
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1.25}
                                            minWidth={0}
                                        >
                                            <Box
                                                sx={{
                                                    width: 34,
                                                    height: 34,
                                                    borderRadius: 1.75,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    bgcolor: alpha(
                                                        card.accentColor,
                                                        isDark ? 0.18 : 0.1,
                                                    ),
                                                    color: card.accentColor,
                                                    flexShrink: 0,
                                                }}
                                            >
                                                <Icon size={18} strokeWidth={2.1} />
                                            </Box>
                                            <Typography
                                                variant="body2"
                                                fontWeight={600}
                                                color="text.secondary"
                                                noWrap
                                            >
                                                {card.label}
                                            </Typography>
                                        </Stack>

                                        <ArrowUpRight
                                            size={16}
                                            color={theme.palette.text.secondary}
                                            style={{ flexShrink: 0 }}
                                        />
                                    </Stack>

                                    {loading ? (
                                        <Skeleton
                                            variant="text"
                                            width={56}
                                            height={40}
                                        />
                                    ) : (
                                        <Typography
                                            variant="h4"
                                            fontWeight={800}
                                            letterSpacing="-0.02em"
                                            color="text.primary"
                                        >
                                            {card.value}
                                        </Typography>
                                    )}

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        sx={{ display: "block", mt: 0.5 }}
                                        noWrap
                                    >
                                        {card.description}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    );
                })}
            </Box>

            {!loading && lowStockCount > 0 && (
                <Alert
                    severity="warning"
                    icon={<PackageSearch size={18} />}
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={() => navigate("/products")}
                            sx={{ fontWeight: 700 }}
                        >
                            Ver produtos
                        </Button>
                    }
                    sx={{
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: alpha(theme.palette.warning.main, 0.35),
                        alignItems: "center",
                    }}
                >
                    <Typography variant="body2" fontWeight={500}>
                        <strong>
                            {lowStockCount}{" "}
                            {lowStockCount === 1
                                ? "produto atingiu"
                                : "produtos atingiram"}
                        </strong>{" "}
                        o estoque mínimo configurado.
                    </Typography>
                </Alert>
            )}
        </Stack>
    );
}