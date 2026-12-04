import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Paper,
    Typography,
    Box,
    Stack,
    Divider,
} from "@mui/material";
import { Inventory, ExpandMore } from "@mui/icons-material";
import type { SaleProductItem } from "../../types/salesTypes";

const CATEGORY_LABELS: Record<string, string> = {
    LENS: "Lentes",
    FRAME: "Armação",
    ACCESSORY: "Acessório",
};

interface ProductAccordionProps {
    products: SaleProductItem[];
    expanded: boolean;
    onChange: (expanded: boolean) => void;
}

export default function ProductAccordion({
    products,
    expanded,
    onChange,
}: ProductAccordionProps) {
    const count = products?.length || 0;

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                overflow: "hidden",
            }}
        >
            <Accordion
                disableGutters
                elevation={0}
                expanded={expanded}
                onChange={(_event, isExpanded) => onChange(isExpanded)}
            >
                <AccordionSummary expandIcon={<ExpandMore />}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                        <Inventory fontSize="small" color="action" />
                        <Typography variant="subtitle1" fontWeight={600}>
                            Produtos
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            ({count})
                        </Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ p: 0, borderTop: "1px solid", borderColor: "divider" }}>
                    {count > 0 ? (
                        <Stack divider={<Divider />}>
                            {products.map((item) => {
                                const quantity = item.quantity || 1;
                                const unitPrice = item.product?.salePrice || 0;
                                const total = unitPrice * quantity;

                                const meta = [
                                    item.product?.category
                                        ? CATEGORY_LABELS[item.product.category] ??
                                        item.product.category
                                        : null,
                                    item.product?.brand?.name,
                                ]
                                    .filter(Boolean)
                                    .join(" • ");

                                const hasFrameDetails = Boolean(
                                    item.frameDetails?.material ||
                                    item.frameDetails?.color ||
                                    item.frameDetails?.reference
                                );

                                return (
                                    <Box key={item.id} sx={{ p: 2.5 }}>
                                        {/* Linha principal: Nome/Meta à esquerda, Valores à direita */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "flex-start",
                                                gap: 2,
                                            }}
                                        >
                                            <Box>
                                                <Typography variant="body1" fontWeight={600}>
                                                    {item.product?.name || "Produto não encontrado"}
                                                </Typography>
                                                {meta && (
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                        display="block"
                                                        sx={{ mt: 0.25 }}
                                                    >
                                                        {meta}
                                                    </Typography>
                                                )}
                                            </Box>

                                            <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                                                <Typography
                                                    variant="subtitle1"
                                                    fontWeight={700}
                                                    color="primary.main"
                                                >
                                                    {formatCurrency(total)}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {quantity} × {formatCurrency(unitPrice)}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        {/* Detalhes da Armação (bloco sutil sem borda pesada) */}
                                        {hasFrameDetails && item.frameDetails && (
                                            <Box
                                                sx={{
                                                    mt: 1.5,
                                                    p: 1.5,
                                                    borderRadius: 1.5,
                                                    bgcolor: "action.hover",
                                                }}
                                            >
                                                <Typography
                                                    variant="caption"
                                                    fontWeight={600}
                                                    color="text.secondary"
                                                    sx={{
                                                        textTransform: "uppercase",
                                                        letterSpacing: 0.5,
                                                        display: "block",
                                                        mb: 0.75,
                                                    }}
                                                >
                                                    Detalhes da armação
                                                </Typography>

                                                <Stack direction="row" spacing={3} flexWrap="wrap">
                                                    {item.frameDetails.material && (
                                                        <DetailItem
                                                            label="Material"
                                                            value={item.frameDetails.material}
                                                        />
                                                    )}
                                                    {item.frameDetails.color && (
                                                        <DetailItem
                                                            label="Cor"
                                                            value={item.frameDetails.color}
                                                        />
                                                    )}
                                                    {item.frameDetails.reference && (
                                                        <DetailItem
                                                            label="Referência"
                                                            value={item.frameDetails.reference}
                                                        />
                                                    )}
                                                </Stack>
                                            </Box>
                                        )}
                                    </Box>
                                );
                            })}
                        </Stack>
                    ) : (
                        <Box sx={{ textAlign: "center", py: 4, px: 2, color: "text.secondary" }}>
                            <Inventory sx={{ fontSize: 36, opacity: 0.3 }} />
                            <Typography variant="body2" fontWeight={500} sx={{ mt: 1 }}>
                                Nenhum produto vinculado
                            </Typography>
                        </Box>
                    )}
                </AccordionDetails>
            </Accordion>
        </Paper>
    );
}

function DetailItem({ label, value }: { label: string; value: string }) {
    return (
        <Box>
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
                {value}
            </Typography>
        </Box>
    );
}

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}