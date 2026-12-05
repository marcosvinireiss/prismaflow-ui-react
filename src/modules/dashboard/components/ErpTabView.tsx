import {
    Alert,
    Box,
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
    Glasses,
    Layers,
    Package,
    Percent,
    Receipt,
    ShoppingBag,
    TrendingUp,
} from "lucide-react";
import type { ErpMetrics } from "../types/dashboardTypes";
import DashboardMetricCard, {
} from "./DashboardMetricCard";
import { formatCurrencyBRL } from "../../../utils/format-currency";

const CATEGORY_LABELS: Record<string, string> = {
    FRAME: "Armações",
    LENS: "Lentes",
    ACCESSORY: "Acessórios",
    SERVICE: "Serviços Ópticos",
};

const MATERIAL_LABELS: Record<string, string> = {
    ACETATE: "Acetato",
    METAL: "Metal",
    RIMLESS: "Balgriff (Sem aro)",
    NYLON: "Fio de Nylon",
    TITANIUM: "Titanium",
    WOOD: "Madeira",
    OTHERS: "Outros",
};

type Props = {
    data: ErpMetrics | null;
    loading: boolean;
};

export default function ErpTabView({ data, loading }: Props) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const categories = data?.revenueByCategory ?? [];
    const totalCategoryRevenue = categories.reduce(
        (acc, item) => acc + item.total,
        0,
    );

    const lowStockProducts = data?.inventory.lowStockProducts ?? [];
    const lowStockCount = data?.inventory.lowStockCount ?? 0;

    return (
        <Stack spacing={3}>
            {/* 1. KPIs de Operação e Estoque */}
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
                    label="Vendas no período"
                    value={String(data?.salesCount ?? 0)}
                    description="Ordens de serviço e vendas ativas"
                    icon={ShoppingBag}
                    accent="primary"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Ticket médio"
                    value={formatCurrencyBRL(data?.averageTicket ?? 0)}
                    description="Valor médio por venda concluída"
                    icon={TrendingUp}
                    accent="success"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Desconto concedido"
                    value={formatCurrencyBRL(data?.totalDiscount ?? 0)}
                    badge={`${data?.discountRatePercent ?? 0}% do subtotal`}
                    description="Total de descontos dados no balcão"
                    icon={Percent}
                    accent="warning"
                    loading={loading}
                />

                <DashboardMetricCard
                    label="Capital em estoque"
                    value={formatCurrencyBRL(data?.inventory.totalStockValue ?? 0)}
                    badge={
                        lowStockCount > 0 ? `${lowStockCount} em alerta` : undefined
                    }
                    description="Custo total das peças disponíveis"
                    icon={Package}
                    accent={lowStockCount > 0 ? "error" : "info"}
                    loading={loading}
                />
            </Box>

            {/* 2. Mix de Categorias + Materiais de Armação & Top Produtos */}
            <Grid container spacing={2.5} alignItems="stretch">
                {/* Coluna Esquerda: Mix de Vendas e Materiais */}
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
                            <Layers size={17} color={theme.palette.primary.main} />
                            <Typography variant="subtitle1" fontWeight={700}>
                                Faturamento por categoria
                            </Typography>
                        </Stack>

                        {loading ? (
                            <Stack spacing={2}>
                                {[1, 2, 3, 4].map((i) => (
                                    <Skeleton key={i} variant="rounded" height={34} />
                                ))}
                            </Stack>
                        ) : (
                            <Stack spacing={2}>
                                {categories.map((cat) => {
                                    const pct =
                                        totalCategoryRevenue > 0
                                            ? Math.round(
                                                (cat.total / totalCategoryRevenue) *
                                                100,
                                            )
                                            : 0;
                                    return (
                                        <Box key={cat.category}>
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
                                                    {CATEGORY_LABELS[cat.category] ??
                                                        cat.category}{" "}
                                                    <Typography
                                                        component="span"
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        ({cat.itemsCount} un.)
                                                    </Typography>
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={700}
                                                    color="text.primary"
                                                >
                                                    {formatCurrencyBRL(cat.total)}{" "}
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

                        {/* Materiais de Armação mais vendidos */}
                        <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
                            <Glasses size={16} color={theme.palette.text.secondary} />
                            <Typography
                                variant="caption"
                                fontWeight={700}
                                color="text.secondary"
                                sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                            >
                                Materiais de armação mais vendidos
                            </Typography>
                        </Stack>

                        {(data?.frameMaterials ?? []).length === 0 ? (
                            <Typography variant="caption" color="text.secondary">
                                Nenhuma armação detalhada no período.
                            </Typography>
                        ) : (
                            <Stack direction="row" flexWrap="wrap" gap={1}>
                                {(data?.frameMaterials ?? []).map((mat) => (
                                    <Chip
                                        key={mat.material}
                                        size="small"
                                        variant="outlined"
                                        label={`${MATERIAL_LABELS[mat.material] ?? mat.material} (${mat.count})`}
                                        sx={{
                                            fontWeight: 600,
                                            borderColor: "divider",
                                        }}
                                    />
                                ))}
                            </Stack>
                        )}
                    </Paper>
                </Grid>

                {/* Coluna Direita: Top Produtos & Alerta de Estoque Mínimo */}
                <Grid size={{ xs: 12, lg: 7 }}>
                    <Stack spacing={2.5} height="100%">
                        {/* Top Produtos */}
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
                            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                                <Receipt size={17} color={theme.palette.primary.main} />
                                <Typography variant="subtitle1" fontWeight={700}>
                                    Produtos mais vendidos
                                </Typography>
                            </Stack>

                            {loading ? (
                                <Stack spacing={1.25}>
                                    {[1, 2, 3].map((i) => (
                                        <Skeleton key={i} variant="rounded" height={44} />
                                    ))}
                                </Stack>
                            ) : (data?.topProducts ?? []).length === 0 ? (
                                <Typography variant="body2" color="text.secondary" py={2}>
                                    Nenhum produto vendido no período selecionado.
                                </Typography>
                            ) : (
                                <Stack spacing={1.25}>
                                    {(data?.topProducts ?? [])
                                        .slice(0, 5)
                                        .map((prod, idx) => (
                                            <Box
                                                key={prod.productId}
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
                                                }}
                                            >
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={1.25}
                                                    minWidth={0}
                                                >
                                                    <Chip
                                                        size="small"
                                                        label={`#${idx + 1}`}
                                                        sx={{
                                                            height: 22,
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
                                                            noWrap
                                                        >
                                                            {prod.name}
                                                        </Typography>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            {prod.brandName
                                                                ? `${prod.brandName} • `
                                                                : ""}
                                                            {CATEGORY_LABELS[prod.category] ??
                                                                prod.category}
                                                        </Typography>
                                                    </Box>
                                                </Stack>

                                                <Box textAlign="right" flexShrink={0}>
                                                    <Typography
                                                        variant="body2"
                                                        fontWeight={800}
                                                    >
                                                        {prod.quantitySold} un.
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        {formatCurrencyBRL(prod.revenue)}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        ))}
                                </Stack>
                            )}
                        </Paper>

                        {/* Alerta de Estoque Mínimo */}
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                borderRadius: 2.5,
                                border: "1px solid",
                                borderColor:
                                    lowStockCount > 0
                                        ? alpha(theme.palette.warning.main, 0.45)
                                        : "divider",
                                bgcolor: "background.paper",
                            }}
                        >
                            <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                                mb={1.5}
                            >
                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <AlertTriangle
                                        size={17}
                                        color={theme.palette.warning.main}
                                    />
                                    <Typography variant="subtitle1" fontWeight={700}>
                                        Reposição de estoque
                                    </Typography>
                                </Stack>

                                <Chip
                                    size="small"
                                    label={`${lowStockCount} abaixo do mínimo`}
                                    color={lowStockCount > 0 ? "warning" : "default"}
                                    variant="outlined"
                                />
                            </Stack>

                            {lowStockProducts.length === 0 ? (
                                <Typography variant="body2" color="text.secondary">
                                    Nenhum item abaixo do estoque mínimo configurado.
                                </Typography>
                            ) : (
                                <Stack spacing={1}>
                                    {lowStockProducts.slice(0, 4).map((item) => (
                                        <Alert
                                            key={item.id}
                                            severity="warning"
                                            sx={{
                                                py: 0.25,
                                                borderRadius: 1.5,
                                                "& .MuiAlert-message": {
                                                    width: "100%",
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    gap: 1,
                                                },
                                            }}
                                        >
                                            <Typography variant="body2" fontWeight={600}>
                                                {item.name}
                                                {item.brandName ? ` (${item.brandName})` : ""}
                                            </Typography>
                                            <Typography variant="caption" fontWeight={700}>
                                                Atual: {item.stockQuantity} / Mín:{" "}
                                                {item.minimumStock}
                                            </Typography>
                                        </Alert>
                                    ))}
                                </Stack>
                            )}
                        </Paper>
                    </Stack>
                </Grid>
            </Grid>
        </Stack>
    );
}