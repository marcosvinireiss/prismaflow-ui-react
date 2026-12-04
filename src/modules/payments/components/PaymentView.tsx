import {
    Box,
    Stack,
    Typography,
    Chip,
    CircularProgress,
    Alert,
    Button,
    Divider,
    Grid,
} from "@mui/material";
import { useMemo, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Printer } from "lucide-react";
import { useGetPaymentById } from "../hooks/usePayments";
import { PaymentMethodLabels, PaymentStatusLabels } from "../types/paymentEnums";
import { CarnetTemplate } from "./CarnetTemplate";
import CarnetPrintDialog from "./CarnetPrintDialog";
import InstallmentsTable from "./InstallmentsTable";
import PayInstallmentDialog from "./PayInstallmentDialog";
import EditInstallmentDialog from "./EditInstallmentDialog";
import type { PaymentStatus } from "../types/paymentEnums";
import type { PaymentInstallmentItem, PaymentMethodItem } from "../types/paymentEntities";
import type { PaymentDetails } from "../types";
import formatDateBR from "@/utils/format-date";

interface PaymentViewProps {
    paymentId: number | undefined;
    initialPayment?: PaymentDetails | null;
    onPayInstallment?: (installmentId: number, paidAmount: number, paidAt?: string) => Promise<void>;
    onEditInstallment?: (
        installmentId: number,
        data: { sequence?: number; amount?: number; dueDate?: string }
    ) => Promise<void>;
}

export default function PaymentView({
    paymentId,
    initialPayment,
    onPayInstallment,
    onEditInstallment,
}: PaymentViewProps) {
    const [payDialogOpen, setPayDialogOpen] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [selectedInstallment, setSelectedInstallment] =
        useState<PaymentInstallmentItem | null>(null);
    const [printDialogOpen, setPrintDialogOpen] = useState(false);
    const [carnetCoverLogoSrc, setCarnetCoverLogoSrc] = useState<string | null>(null);
    const [showCarnetCover, setShowCarnetCover] = useState(true);

    const carnetRef = useRef<HTMLDivElement>(null);

    const { data: apiResponse, isLoading, error, isFetching } = useGetPaymentById(paymentId);

    const payment = useMemo(() => {
        const fetchedPayment = apiResponse?.data;
        if (!fetchedPayment) return initialPayment ?? undefined;

        return {
            ...fetchedPayment,
            clientName:
                fetchedPayment.clientName ||
                fetchedPayment.sale?.client?.name ||
                initialPayment?.clientName ||
                initialPayment?.sale?.client?.name ||
                "Cliente não informado",
        };
    }, [apiResponse?.data, initialPayment]);

    const handlePrint = useReactToPrint({
        contentRef: carnetRef,
        documentTitle: `Carne-Pagamento-${payment?.saleId ?? paymentId}`,
        pageStyle: `
            @page { size: A4; margin: 0; }
            @media print {
                body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
        `,
    });

    const handleConfirmCarnetPrint = (logoSrc: string | null, showCover: boolean) => {
        setCarnetCoverLogoSrc(logoSrc);
        setShowCarnetCover(showCover);
        setPrintDialogOpen(false);
        window.setTimeout(() => handlePrint(), 50);
    };

    const pendingAmount = useMemo(() => {
        if (!payment) return 0;
        return Math.max(0, payment.total - payment.paidAmount);
    }, [payment]);

    const installmentMethods = useMemo(
        () =>
            payment?.methods.filter(
                (m) => m.method === "INSTALLMENT" && m.installmentItems.length > 0
            ) ?? [],
        [payment]
    );

    const installmentStatsByMethod = useMemo(() => {
        return installmentMethods.map((m) => {
            const paid = m.installmentItems.filter((i) => i.paidAt !== null).length;
            const totalPaid = m.installmentItems.reduce((acc, i) => acc + i.paidAmount, 0);
            const totalPending = m.installmentItems.reduce(
                (acc, i) => acc + Math.max(0, i.amount - i.paidAmount),
                0
            );
            return {
                methodId: m.id,
                total: m.installmentItems.length,
                paid,
                totalPaid,
                totalPending,
            };
        });
    }, [installmentMethods]);

    const allInstallmentItems = useMemo(
        () => payment?.methods.flatMap((m) => m.installmentItems) ?? [],
        [payment]
    );

    const getStatusColor = (status: PaymentStatus) => {
        switch (status) {
            case "CONFIRMED":
                return "success";
            case "PENDING":
                return "warning";
            case "CANCELED":
                return "error";
            default:
                return "default";
        }
    };

    const handleOpenPayDialog = (installmentId: number) => {
        const installment = allInstallmentItems.find((i) => i.id === installmentId);
        if (installment) {
            setSelectedInstallment(installment);
            setPayDialogOpen(true);
        }
    };

    const handleConfirmPay = async (
        installmentId: number,
        paidAmount: number,
        paidAt?: string
    ) => {
        if (onPayInstallment) {
            await onPayInstallment(installmentId, paidAmount, paidAt);
        }
        setPayDialogOpen(false);
        setSelectedInstallment(null);
    };

    const handleOpenEditDialog = (installment: PaymentInstallmentItem) => {
        setSelectedInstallment(installment);
        setEditDialogOpen(true);
    };

    const handleConfirmEdit = async (
        installmentId: number,
        data: { sequence?: number; amount?: number; dueDate?: string }
    ) => {
        if (onEditInstallment) {
            await onEditInstallment(installmentId, data);
        }
        setEditDialogOpen(false);
        setSelectedInstallment(null);
    };

    if (!paymentId) {
        return (
            <Alert severity="info">
                Selecione um pagamento para visualizar os detalhes.
            </Alert>
        );
    }

    if (isLoading || isFetching) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
                <CircularProgress size={24} />
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1.5 }}>
                    Carregando detalhes do pagamento...
                </Typography>
            </Box>
        );
    }

    if (error) {
        return (
            <Alert severity="error">
                Erro ao carregar detalhes do pagamento:{" "}
                {error.response?.data?.message ?? error.message}
            </Alert>
        );
    }

    if (!payment) {
        return <Alert severity="warning">Pagamento não encontrado.</Alert>;
    }

    const saleDateFormatted = formatDateBR(payment.saleDate ?? payment.sale?.saleDate);
    const lastPaymentFormatted = formatDateBR(payment.lastPaymentAt);

    return (
        <>
            <Stack spacing={3}>
                {/* 1. Identificação + Status */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
                            {payment.clientName || "Cliente não informado"}
                        </Typography>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            display="block"
                            sx={{ mt: 0.25 }}
                        >
                            Pagamento #{payment.id} • Venda #{payment.saleId}
                        </Typography>
                    </Box>

                    <Chip
                        label={PaymentStatusLabels[payment.status]}
                        color={getStatusColor(payment.status)}
                        size="small"
                    />
                </Box>

                {/* 2. Valores */}
                <Box>
                    <SectionTitle>Valores</SectionTitle>
                    <Grid container spacing={1.25}>
                        <Grid size={{ xs: 12, sm: 4 }}>
                            <MetricCard
                                label="Valor Total"
                                value={formatCurrency(payment.total)}
                                highlight
                            />
                        </Grid>
                        <Grid size={{ xs: 6, sm: 4 }}>
                            <MetricCard
                                label="Valor Pago"
                                value={formatCurrency(payment.paidAmount)}
                            />
                        </Grid>
                        <Grid size={{ xs: 6, sm: 4 }}>
                            <MetricCard
                                label="Valor Pendente"
                                value={formatCurrency(pendingAmount)}
                            />
                        </Grid>
                    </Grid>

                    <Stack
                        spacing={0.75}
                        divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                        sx={{ mt: 1.5 }}
                    >
                        <Row label="Subtotal" value={formatCurrency(payment.subtotal)} />
                        <Row label="Desconto" value={formatCurrency(payment.discount)} />
                        <Row label="Parcelas Pagas" value={payment.installmentsPaid} />
                        <Row label="Data da venda" value={saleDateFormatted} />
                        <Row label="Último pagamento" value={lastPaymentFormatted} />
                    </Stack>
                </Box>

                <Divider />

                {/* 3. Métodos de Pagamento */}
                <Box>
                    <SectionTitle>Métodos de pagamento</SectionTitle>
                    {payment.methods.length === 0 ? (
                        <Typography variant="body2" color="text.secondary">
                            Nenhum método configurado.
                        </Typography>
                    ) : (
                        <Stack spacing={1.25}>
                            {payment.methods.map((m: PaymentMethodItem) => (
                                <Box
                                    key={m.id}
                                    sx={{
                                        p: 1.5,
                                        borderRadius: 1.5,
                                        bgcolor: "action.hover",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Box>
                                        <Typography variant="body2" fontWeight={600}>
                                            {PaymentMethodLabels[m.method]}
                                            {m.method === "INSTALLMENT" && m.installments
                                                ? ` — ${m.installments}x`
                                                : ""}
                                        </Typography>
                                        {m.paidAt && (
                                            <Typography variant="caption" color="text.secondary">
                                                Pago em {formatDateBR(m.paidAt)}
                                            </Typography>
                                        )}
                                    </Box>

                                    <Stack direction="row" spacing={1.25} alignItems="center">
                                        <Typography variant="body2" fontWeight={600}>
                                            {formatCurrency(m.amount)}
                                        </Typography>
                                        <Chip
                                            label={m.isPaid ? "Pago" : "Pendente"}
                                            color={m.isPaid ? "success" : "default"}
                                            size="small"
                                            variant={m.isPaid ? "filled" : "outlined"}
                                        />
                                    </Stack>
                                </Box>
                            ))}
                        </Stack>
                    )}
                </Box>

                {/* 4. Resumo e Tabela por Método de Parcelamento */}
                {installmentMethods.map((m, index) => {
                    const stats = installmentStatsByMethod[index];
                    const installmentValue = m.amount / (m.installments ?? 1);

                    return (
                        <Box key={m.id}>
                            <Divider sx={{ mb: 2.5 }} />

                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                flexWrap="wrap"
                                gap={1}
                                mb={1.5}
                            >
                                <Box>
                                    <SectionTitle sx={{ mb: 0.25 }}>Carnê</SectionTitle>
                                    <Typography variant="subtitle2" fontWeight={600}>
                                        {m.installments}x de {formatCurrency(installmentValue)}
                                    </Typography>
                                </Box>

                                {index === 0 && (
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        startIcon={<Printer size={15} />}
                                        onClick={() => setPrintDialogOpen(true)}
                                    >
                                        Imprimir Carnê
                                    </Button>
                                )}
                            </Stack>

                            {/* Resumo do carnê em grid compacto */}
                            <Grid container spacing={1.25} mb={2}>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <MetricCard
                                        label="Total de Parcelas"
                                        value={stats.total}
                                        compact
                                    />
                                </Grid>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <MetricCard
                                        label="Parcelas Pagas"
                                        value={`${stats.paid} de ${stats.total}`}
                                        compact
                                    />
                                </Grid>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <MetricCard
                                        label="Total Pago"
                                        value={formatCurrency(stats.totalPaid)}
                                        compact
                                    />
                                </Grid>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <MetricCard
                                        label="Pendente"
                                        value={formatCurrency(stats.totalPending)}
                                        compact
                                    />
                                </Grid>
                            </Grid>

                            <SectionTitle>Detalhes das parcelas</SectionTitle>
                            <InstallmentsTable
                                installments={m.installmentItems}
                                onPay={handleOpenPayDialog}
                                onEdit={handleOpenEditDialog}
                                loading={isFetching}
                            />
                        </Box>
                    );
                })}
            </Stack>

            {/* Diálogos e template oculto de impressão */}
            <PayInstallmentDialog
                open={payDialogOpen}
                installment={selectedInstallment}
                onClose={() => {
                    setPayDialogOpen(false);
                    setSelectedInstallment(null);
                }}
                onConfirm={handleConfirmPay}
                loading={isFetching}
            />

            <EditInstallmentDialog
                open={editDialogOpen}
                installment={selectedInstallment}
                onClose={() => {
                    setEditDialogOpen(false);
                    setSelectedInstallment(null);
                }}
                onConfirm={handleConfirmEdit}
                loading={isFetching}
            />

            <CarnetPrintDialog
                open={printDialogOpen}
                onClose={() => setPrintDialogOpen(false)}
                onConfirm={handleConfirmCarnetPrint}
            />

            <Box sx={{ display: "none" }}>
                <CarnetTemplate
                    ref={carnetRef}
                    payment={payment}
                    coverLogoSrc={carnetCoverLogoSrc}
                    showCover={showCarnetCover}
                />
            </Box>
        </>
    );
}

// ==============================
// Subcomponentes auxiliares
// ==============================
function SectionTitle({
    children,
    sx,
}: {
    children: React.ReactNode;
    sx?: object;
}) {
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
                ...sx,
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
    compact = false,
}: {
    label: string;
    value: string | number;
    highlight?: boolean;
    compact?: boolean;
}) {
    return (
        <Box
            sx={{
                p: compact ? 1.25 : 1.5,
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
                variant={compact ? "body2" : "subtitle1"}
                fontWeight={700}
                color={highlight ? "primary.main" : "text.primary"}
            >
                {value}
            </Typography>
        </Box>
    );
}

function Row({ label, value }: { label: string; value: string | number | null | undefined }) {
    if (value == null || value === "" || (typeof value === "number" && isNaN(value))) {
        return null;
    }

    return (
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
                {label}
            </Typography>
            <Typography variant="body2" fontWeight={500} textAlign="right">
                {value}
            </Typography>
        </Box>
    );
}

function formatCurrency(value: number | undefined | null): string {
    if (value == null || isNaN(value)) return "R$ 0,00";
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}