import { Box, Divider, Grid, Stack, Typography } from "@mui/material";
import type { Product } from "../types/productTypes";
import { ProductCategoryLabels } from "../types/productTypes";

export default function ProductView({ product }: { product: Product }) {
    const markupPercent = (product.markup - 1) * 100;

    return (
        <Stack spacing={2.5}>
            {/* 1. Identificação Principal */}
            <Box>
                <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
                    {product.name}
                </Typography>
                {product.description && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.75, whiteSpace: "pre-line" }}
                    >
                        {product.description}
                    </Typography>
                )}
            </Box>

            {/* 2. Financeiro */}
            <Box>
                <SectionTitle>Valores</SectionTitle>
                <Grid container spacing={1}>
                    <Grid size={4}>
                        <MetricCard
                            label="Venda"
                            value={formatCurrency(product.salePrice)}
                            highlight
                        />
                    </Grid>
                    <Grid size={4}>
                        <MetricCard
                            label="Custo"
                            value={formatCurrency(product.costPrice)}
                        />
                    </Grid>
                    <Grid size={4}>
                        <MetricCard
                            label="Acréscimo"
                            value={formatPercent(markupPercent)}
                        />
                    </Grid>
                </Grid>
            </Box>

            {/* 3. Estoque */}
            <Box>
                <SectionTitle>Estoque</SectionTitle>
                <Grid container spacing={1}>
                    <Grid size={6}>
                        <MetricCard
                            label="Atual"
                            value={product.stockQuantity}
                        />
                    </Grid>
                    <Grid size={6}>
                        <MetricCard
                            label="Mínimo"
                            value={product.minimumStock}
                        />
                    </Grid>
                </Grid>
            </Box>

            {/* 4. Classificação */}
            <Box>
                <SectionTitle>Classificação</SectionTitle>
                <Stack
                    spacing={1}
                    divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                >
                    <Row
                        label="Categoria"
                        value={ProductCategoryLabels[product.category]}
                    />
                    <Row
                        label="Marca"
                        value={product.brand?.name ?? "Sem marca"}
                    />
                </Stack>
            </Box>
        </Stack>
    );
}

// ==========================
// 🔹 Subcomponentes reutilizáveis (Padrão do Sistema)
// ==========================
function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <Typography
            variant="caption"
            fontWeight={600}
            color="text.secondary"
            sx={{
                textTransform: "uppercase",
                letterSpacing: 0.5,
                display: "block",
                mb: 1,
            }}
        >
            {children}
        </Typography>
    );
}

function MetricCard({
    label,
    value,
    highlight = false,
}: {
    label: string;
    value: string | number;
    highlight?: boolean;
}) {
    return (
        <Box
            sx={{
                p: 1.25,
                borderRadius: 1.5,
                bgcolor: highlight ? "primary.50" : "action.hover",
                border: "1px solid",
                borderColor: highlight ? "primary.200" : "transparent",
            }}
        >
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography
                variant="subtitle2"
                fontWeight={600}
                color={highlight ? "primary.main" : "text.primary"}
            >
                {value}
            </Typography>
        </Box>
    );
}

function Row({
    label,
    value,
}: {
    label: string;
    value: string | number | null | undefined;
}) {
    if (!value && value !== 0) return null;

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
            }}
        >
            <Typography variant="body2" color="text.secondary">
                {label}
            </Typography>
            <Typography variant="body2" fontWeight={500} textAlign="right">
                {value}
            </Typography>
        </Box>
    );
}

// ==========================
// 🔹 Helpers
// ==========================
function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function formatPercent(value: number) {
    return `${value.toFixed(2)}%`;
}