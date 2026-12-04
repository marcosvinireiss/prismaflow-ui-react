import { Box, Divider, Paper, Typography } from "@mui/material";
import { forwardRef } from "react";
import formatDateBR from "@/utils/format-date";
import type { PaymentDetails, PaymentInstallmentItem } from "../types";

const PAGE_PADDING_MM = 8;
const BLOCKS_PER_PAGE = 5;
// (297mm - 16mm) / 5 = 56.2mm (~5.6cm — bem próximo dos 6cm solicitados e cabem 5 blocos por A4)
const SECTION_HEIGHT_MM = (297 - PAGE_PADDING_MM * 2) / BLOCKS_PER_PAGE;

interface CarnetTemplateProps {
    payment: PaymentDetails;
    coverLogoSrc?: string | null;
    showCover?: boolean;
}

export const CarnetTemplate = forwardRef<HTMLDivElement, CarnetTemplateProps>(
    ({ payment, coverLogoSrc, showCover = true }, ref) => {
        const installments: PaymentInstallmentItem[] = payment.methods
            .filter((m) => m.method === "INSTALLMENT")
            .flatMap((m) => m.installmentItems);

        const clientName = payment.clientName ?? "Cliente";
        const saleId = payment.saleId;
        const totalAmount = payment.total;

        const formatCurrency = (value: number) =>
            value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

        const formatDate = (dateString: string | null) => formatDateBR(dateString);

        // Calcula onde quebrar a página (5 blocos por folha A4)
        const shouldBreakAfter = (index: number) => {
            if (index === installments.length - 1) return false;
            const totalBlocksRendered = (showCover ? 1 : 0) + (index + 1);
            return totalBlocksRendered % BLOCKS_PER_PAGE === 0;
        };

        return (
            <Box
                ref={ref}
                sx={{
                    width: "210mm",
                    minHeight: "297mm",
                    backgroundColor: "white",
                    padding: `${PAGE_PADDING_MM}mm`,
                    fontFamily: "Arial, sans-serif",
                    fontSize: "10pt",
                    color: "#000",
                    "@media print": {
                        padding: `${PAGE_PADDING_MM}mm`,
                        margin: 0,
                    },
                }}
            >
                {/* CAPA OPCIONAL */}
                {showCover && (
                    <Box
                        sx={{
                            height: `${SECTION_HEIGHT_MM}mm`,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            border: "2px solid #000",
                            p: 1.75,
                            color: "#000",
                            backgroundColor: "#fff",
                            pageBreakInside: "avoid",
                            boxSizing: "border-box",
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                                gap: 2,
                            }}
                        >
                            <Box sx={{ maxWidth: coverLogoSrc ? "68%" : "100%" }}>
                                <Typography
                                    variant="overline"
                                    sx={{ letterSpacing: "0.24em", fontSize: "0.62rem", lineHeight: 1 }}
                                >
                                    CARNÊ DE PAGAMENTO
                                </Typography>

                                <Typography variant="h6" fontWeight={800} sx={{ mt: 0.4, lineHeight: 1.1 }}>
                                    Plano de parcelas da venda #{saleId}
                                </Typography>

                                <Typography variant="body2" sx={{ mt: 0.4, fontSize: "0.8rem" }}>
                                    Cliente: <strong>{clientName}</strong>
                                </Typography>
                            </Box>

                            {coverLogoSrc && (
                                <Box
                                    component="img"
                                    src={coverLogoSrc}
                                    alt="Logo da ótica"
                                    sx={{
                                        width: 130,
                                        height: 54,
                                        objectFit: "contain",
                                    }}
                                />
                            )}
                        </Box>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                gap: 1,
                            }}
                        >
                            <CoverStat label="Valor total" value={formatCurrency(totalAmount)} />
                            <CoverStat label="Parcelas" value={`${installments.length}x`} />
                            <CoverStat label="Emitido em" value={new Date().toLocaleDateString("pt-BR")} />
                        </Box>
                    </Box>
                )}

                {/* PARCELAS */}
                {installments.map((installment, index) => (
                    <Box key={installment.id} sx={{ pageBreakInside: "avoid" }}>
                        <Paper
                            elevation={0}
                            sx={{
                                border: "2px solid #000",
                                borderRadius: 0,
                                overflow: "hidden",
                                boxSizing: "border-box",
                            }}
                        >
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "2fr 1fr",
                                    height: `${SECTION_HEIGHT_MM}mm`,
                                    boxSizing: "border-box",
                                }}
                            >
                                {/* 1ª VIA - CLIENTE */}
                                <Box
                                    sx={{
                                        px: 1.25,
                                        py: 0.85,
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    {/* Cabeçalho da 1ª via: Título à esquerda | Logo maior acima de PARCELA N/X à direita */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: coverLogoSrc ? "flex-end" : "center",
                                            gap: 1,
                                        }}
                                    >
                                        <Box>
                                            <Typography
                                                variant="caption"
                                                fontWeight="bold"
                                                sx={{ fontSize: "0.74rem", display: "block", lineHeight: 1.1 }}
                                            >
                                                1ª VIA - CLIENTE
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{ fontSize: "0.6rem", lineHeight: 1 }}
                                            >
                                                Venda #{saleId}
                                            </Typography>
                                        </Box>

                                        <Box
                                            sx={{
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "flex-end",
                                            }}
                                        >
                                            {coverLogoSrc && (
                                                <Box
                                                    component="img"
                                                    src={coverLogoSrc}
                                                    alt="Logo da ótica"
                                                    sx={{
                                                        height: 30,
                                                        maxWidth: 115,
                                                        objectFit: "contain",
                                                        mb: 0.3,
                                                    }}
                                                />
                                            )}

                                            <Typography
                                                variant="caption"
                                                fontWeight="bold"
                                                sx={{ fontSize: "0.72rem", lineHeight: 1 }}
                                            >
                                                PARCELA {installment.sequence}/{installments.length}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Divider sx={{ my: 0.35 }} />

                                    {/* Dados da parcela */}
                                    <Box
                                        sx={{
                                            display: "grid",
                                            gridTemplateColumns: "1.4fr 1fr 1fr",
                                            gap: 0.5,
                                            alignItems: "center",
                                        }}
                                    >
                                        <DetailItem label="Cliente" value={clientName} />
                                        <DetailItem
                                            label="Vencimento"
                                            value={formatDate(installment.dueDate)}
                                            emphasis
                                        />
                                        <DetailItem
                                            label="Valor"
                                            value={formatCurrency(installment.amount)}
                                            highlight
                                        />
                                    </Box>

                                    {/* Rodapé assinatura */}
                                    <Box sx={{ pt: 0.45, borderTop: "1px solid #ccc" }}>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            sx={{ fontSize: "0.62rem", lineHeight: 1 }}
                                        >
                                            Data do Pagamento: ___/___/_____ | Assinatura: _____________________
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* 2ª VIA - LOJA */}
                                <Box
                                    sx={{
                                        px: 1,
                                        py: 0.75,
                                        backgroundColor: "#f8fafc",
                                        borderLeft: "2px dashed #999",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <Box>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                mb: 0.4,
                                            }}
                                        >
                                            <Typography
                                                variant="caption"
                                                fontWeight="bold"
                                                sx={{ fontSize: "0.6rem", lineHeight: 1 }}
                                            >
                                                2ª VIA - LOJA
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                fontWeight="bold"
                                                sx={{ fontSize: "0.6rem", lineHeight: 1 }}
                                            >
                                                {installment.sequence}/{installments.length}
                                            </Typography>
                                        </Box>

                                        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0.35 }}>
                                            <Box sx={{ gridColumn: "1 / -1" }}>
                                                <StackedItem label="Cliente" value={clientName} />
                                            </Box>
                                            <StackedItem
                                                label="Vencimento"
                                                value={formatDate(installment.dueDate)}
                                            />
                                            <StackedItem
                                                label="Valor"
                                                value={formatCurrency(installment.amount)}
                                                highlight
                                            />
                                        </Box>
                                    </Box>

                                    <Box sx={{ pt: 0.45, borderTop: "1px solid #d1d5db" }}>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            sx={{ fontSize: "0.56rem", lineHeight: 1 }}
                                        >
                                            Venda #{saleId} • Rec.: ______________
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Paper>

                        {shouldBreakAfter(index) && <Box sx={{ pageBreakAfter: "always" }} />}
                    </Box>
                ))}
            </Box>
        );
    }
);

function CoverStat({ label, value }: { label: string; value: string }) {
    return (
        <Box
            sx={{
                px: 1,
                py: 0.65,
                border: "1px solid #d1d5db",
            }}
        >
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.58rem", lineHeight: 1, display: "block" }}>
                {label}
            </Typography>
            <Typography variant="body2" fontWeight={700} sx={{ fontSize: "0.8rem", lineHeight: 1.2 }}>
                {value}
            </Typography>
        </Box>
    );
}

function DetailItem({
    label,
    value,
    emphasis = false,
    highlight = false,
}: {
    label: string;
    value: string;
    emphasis?: boolean;
    highlight?: boolean;
}) {
    return (
        <Box>
            <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: "0.58rem", lineHeight: 1, display: "block" }}
            >
                {label}
            </Typography>
            <Typography
                variant="caption"
                fontWeight="bold"
                color={emphasis ? "error" : highlight ? "primary" : "text.primary"}
                sx={{ fontSize: highlight ? "0.82rem" : "0.7rem", lineHeight: 1.15 }}
            >
                {value}
            </Typography>
        </Box>
    );
}

function StackedItem({
    label,
    value,
    highlight = false,
}: {
    label: string;
    value: string;
    highlight?: boolean;
}) {
    return (
        <Box>
            <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ fontSize: "0.52rem", lineHeight: 1 }}
            >
                {label}
            </Typography>
            <Typography
                variant="caption"
                fontWeight={highlight ? 700 : 600}
                color={highlight ? "primary" : "text.primary"}
                sx={{ fontSize: highlight ? "0.64rem" : "0.58rem", lineHeight: 1.05 }}
            >
                {value}
            </Typography>
        </Box>
    );
}

CarnetTemplate.displayName = "CarnetTemplate";