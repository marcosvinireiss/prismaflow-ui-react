import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Paper,
    Typography,
    Box,
    Chip,
    Divider,
    Button,
    CircularProgress,
    Stack,
} from "@mui/material";
import { ArrowBack, Edit } from "@mui/icons-material";
import { useNotification } from "@/context/NotificationContext";
import ProductAccordion from "@/modules/sales/components/saleDetails/ProductAccordion";
import ServiceAccordion from "@/modules/sales/components/saleDetails/ServiceAccordion";
import ProtocolAccordion from "@/modules/sales/components/saleDetails/ProtocolAccordion";
import { useGetSaleById } from "../hooks/useSales";
import formatDateBR from "@/utils/format-date";

const PAYMENT_STATUS_MAP: Record<
    string,
    { label: string; color: "success" | "warning" | "error" | "default" }
> = {
    CONFIRMED: { label: "Pago", color: "success" },
    PENDING: { label: "Pendente", color: "warning" },
    CANCELED: { label: "Cancelado", color: "error" },
};

export default function SalesDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addNotification } = useNotification();

    const saleId = id ? parseInt(id) : null;
    const { data: apiResponse, isLoading, error } = useGetSaleById(saleId);
    const [expandedAccordion, setExpandedAccordion] = useState<string | false>("products");

    const sale = apiResponse?.data;

    useEffect(() => {
        if (error) {
            addNotification("Erro ao carregar detalhes da venda.", "error");
        }
    }, [error, addNotification]);

    const handleBack = () => navigate("/sales");

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress />
            </Box>
        );
    }

    if (!sale) {
        return (
            <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" mb={2}>
                    Venda não encontrada
                </Typography>
                <Button onClick={handleBack} startIcon={<ArrowBack />}>
                    Voltar para lista
                </Button>
            </Paper>
        );
    }

    const paymentStatus = sale.payment?.status
        ? PAYMENT_STATUS_MAP[sale.payment.status] ?? {
            label: sale.payment.status,
            color: "default" as const,
        }
        : null;

    return (
        <Box>
            {/* 🔹 Header Limpo e Direto */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: { xs: "flex-start", sm: "center" },
                    justifyContent: "space-between",
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 2,
                    mb: 3,
                }}
            >
                <Box>
                    <Button
                        size="small"
                        onClick={handleBack}
                        startIcon={<ArrowBack fontSize="small" />}
                        sx={{ mb: 0.5, ml: -1, color: "text.secondary" }}
                    >
                        Voltar para vendas
                    </Button>

                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Typography variant="h5" fontWeight={700}>
                            Venda #{sale.id}
                        </Typography>
                        <Chip
                            label={sale.isActive ? "Ativa" : "Cancelada"}
                            color={sale.isActive ? "success" : "error"}
                            size="small"
                        />
                    </Stack>

                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        Realizada em {formatDateBR(sale.saleDate)}
                        {sale.updatedAt && ` • Atualizada em ${formatDateBR(sale.updatedAt)}`}
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<Edit fontSize="small" />}
                    onClick={() => navigate(`/sales/edit/${sale.id}`)}
                >
                    Editar Venda
                </Button>
            </Box>

            {/* 🔹 Layout Principal (2 Colunas) */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", lg: "row" },
                    gap: 3,
                    alignItems: "flex-start",
                }}
            >
                {/* Coluna da Esquerda: Itens da Venda */}
                <Box sx={{ flex: 2, width: "100%" }}>
                    <Stack spacing={2}>
                        <ProductAccordion
                            products={sale.productItems || []}
                            expanded={expandedAccordion === "products"}
                            onChange={(isExpanded) =>
                                setExpandedAccordion(isExpanded ? "products" : false)
                            }
                        />

                        <ServiceAccordion
                            services={sale.serviceItems || []}
                            expanded={expandedAccordion === "services"}
                            onChange={(isExpanded) =>
                                setExpandedAccordion(isExpanded ? "services" : false)
                            }
                        />

                        <ProtocolAccordion
                            protocol={sale.protocol || null}
                            prescription={sale.prescription || null}
                            expanded={expandedAccordion === "protocol"}
                            onChange={(isExpanded) =>
                                setExpandedAccordion(isExpanded ? "protocol" : false)
                            }
                        />

                        {sale.notes && (
                            <SectionCard title="Observações">
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ whiteSpace: "pre-line" }}
                                >
                                    {sale.notes}
                                </Typography>
                            </SectionCard>
                        )}
                    </Stack>
                </Box>

                {/* Coluna da Direita: Resumo Financeiro e Cliente (Sticky) */}
                <Box
                    sx={{
                        flex: 1,
                        width: "100%",
                        minWidth: { lg: 320 },
                        position: { lg: "sticky" },
                        top: { lg: 24 },
                    }}
                >
                    <Stack spacing={2.5}>
                        {/* Resumo Financeiro */}
                        <SectionCard
                            title="Resumo Financeiro"
                            action={
                                paymentStatus && (
                                    <Chip
                                        label={paymentStatus.label}
                                        color={paymentStatus.color}
                                        size="small"
                                        variant="outlined"
                                    />
                                )
                            }
                        >
                            <Stack spacing={1.25}>
                                <Row
                                    label="Subtotal"
                                    value={formatCurrency(sale.subtotal ?? 0)}
                                />
                                {(sale.discount ?? 0) > 0 && (
                                    <Row
                                        label="Desconto"
                                        value={`- ${formatCurrency(sale.discount)}`}
                                        valueColor="error.main"
                                    />
                                )}

                                <Divider sx={{ my: 0.5 }} />

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    }}
                                >
                                    <Typography variant="subtitle2" fontWeight={600}>
                                        Total
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                        color="primary.main"
                                    >
                                        {formatCurrency(sale.total ?? 0)}
                                    </Typography>
                                </Box>
                            </Stack>
                        </SectionCard>

                        {/* Dados do Cliente */}
                        <SectionCard title="Cliente">
                            <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
                                {sale.client?.name || "Cliente não informado"}
                            </Typography>

                            <Stack
                                spacing={1}
                                divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                            >
                                <Row label="CPF" value={sale.client?.cpf} />
                                <Row label="Telefone" value={sale.client?.phone01} />
                                <Row label="E-mail" value={sale.client?.email} />
                            </Stack>
                        </SectionCard>
                    </Stack>
                </Box>
            </Box>
        </Box>
    );
}

// ==========================
// 🔹 Subcomponentes auxiliares (Padrão do Sistema)
// ==========================
function SectionCard({
    title,
    action,
    children,
}: {
    title: string;
    action?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2,
                }}
            >
                <Typography
                    variant="caption"
                    fontWeight={600}
                    color="text.secondary"
                    sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                >
                    {title}
                </Typography>
                {action}
            </Box>
            {children}
        </Paper>
    );
}

function Row({
    label,
    value,
    valueColor = "text.primary",
}: {
    label: string;
    value: string | number | null | undefined;
    valueColor?: string;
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
            <Typography variant="body2" fontWeight={500} color={valueColor} textAlign="right">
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