import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    Typography,
    Alert,
    CircularProgress,
    Stack,
    Grid,
    IconButton,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import { DollarSign, X } from "lucide-react";
import CurrencyInput from "@/components/imask/CurrencyInput";
import formatDateBR from "@/utils/format-date";
import type { PaymentInstallmentItem } from "../types/paymentEntities";

interface PayInstallmentFormValues {
    paidAmount: number;
    paidAt: string;
}

interface PayInstallmentDialogProps {
    open: boolean;
    installment: PaymentInstallmentItem | null;
    onClose: () => void;
    onConfirm: (installmentId: number, paidAmount: number, paidAt?: string) => Promise<void>;
    loading?: boolean;
}

export default function PayInstallmentDialog({
    open,
    installment,
    onClose,
    onConfirm,
    loading = false,
}: PayInstallmentDialogProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const remainingAmount = installment
        ? Math.max(0, installment.amount - installment.paidAmount)
        : 0;

    const { control, handleSubmit, reset, watch } = useForm<PayInstallmentFormValues>({
        defaultValues: {
            paidAmount: remainingAmount,
            paidAt: new Date().toISOString().split("T")[0],
        },
    });

    useEffect(() => {
        if (open && installment) {
            reset({
                paidAmount: Math.max(0, installment.amount - installment.paidAmount),
                paidAt: new Date().toISOString().split("T")[0],
            });
            setError(null);
        }
    }, [open, installment, reset]);

    const paidAmountValue = watch("paidAmount");
    const isPartialPayment = paidAmountValue > 0 && paidAmountValue < remainingAmount;
    const willCompletePay = paidAmountValue >= remainingAmount && remainingAmount > 0;

    const onSubmit = async (data: PayInstallmentFormValues) => {
        if (!installment) return;

        if (data.paidAmount <= 0) {
            setError("O valor pago deve ser maior que zero.");
            return;
        }

        if (data.paidAmount > remainingAmount) {
            setError(
                `O valor pago não pode ser maior que o valor restante (${formatCurrency(remainingAmount)}).`
            );
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            const paidAt = data.paidAt ? new Date(data.paidAt).toISOString() : undefined;
            await onConfirm(installment.id, data.paidAmount, paidAt);
            reset();
        } catch (err: unknown) {
            const message =
                err instanceof Error ? err.message : "Erro ao processar pagamento da parcela.";
            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        if (isSubmitting) return;
        reset();
        setError(null);
        onClose();
    };

    const handlePayFull = () => {
        reset({
            paidAmount: remainingAmount,
            paidAt: watch("paidAt") || new Date().toISOString().split("T")[0],
        });
    };

    if (!installment) return null;

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{ sx: { borderRadius: 2 } }}
        >
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    py: 2,
                }}
            >
                <Box>
                    <Typography variant="h6" fontWeight={600} lineHeight={1.2}>
                        Pagar Parcela #{installment.sequence}
                    </Typography>
                    {installment.dueDate && (
                        <Typography variant="caption" color="text.secondary">
                            Vencimento em {formatDateBR(installment.dueDate)}
                        </Typography>
                    )}
                </Box>

                <IconButton size="small" onClick={handleClose} disabled={isSubmitting}>
                    <X size={18} />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <form onSubmit={handleSubmit(onSubmit)} id="pay-installment-form">
                    <Stack spacing={2.5}>
                        {/* Resumo da Parcela */}
                        <Box>
                            <SectionTitle>Resumo da parcela</SectionTitle>
                            <Grid container spacing={1.25}>
                                <Grid size={4}>
                                    <MetricBox
                                        label="Valor total"
                                        value={formatCurrency(installment.amount)}
                                    />
                                </Grid>
                                <Grid size={4}>
                                    <MetricBox
                                        label="Já pago"
                                        value={formatCurrency(installment.paidAmount)}
                                    />
                                </Grid>
                                <Grid size={4}>
                                    <MetricBox
                                        label="Restante"
                                        value={formatCurrency(remainingAmount)}
                                        highlight
                                    />
                                </Grid>
                            </Grid>
                        </Box>

                        {/* Dados do Pagamento */}
                        <Box>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={1}
                            >
                                <SectionTitle sx={{ mb: 0 }}>Dados do pagamento</SectionTitle>

                                {isPartialPayment && (
                                    <Button
                                        size="small"
                                        variant="text"
                                        onClick={handlePayFull}
                                        disabled={isSubmitting}
                                        sx={{ py: 0, minHeight: "auto", fontSize: "0.75rem" }}
                                    >
                                        Pagar restante ({formatCurrency(remainingAmount)})
                                    </Button>
                                )}
                            </Stack>

                            <Grid container spacing={1.5}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Controller
                                        name="paidAmount"
                                        control={control}
                                        rules={{
                                            required: "Informe o valor a pagar",
                                            min: {
                                                value: 0.01,
                                                message: "Deve ser maior que zero",
                                            },
                                            max: {
                                                value: remainingAmount,
                                                message: `Máximo ${formatCurrency(remainingAmount)}`,
                                            },
                                        }}
                                        render={({ field, fieldState }) => (
                                            <CurrencyInput
                                                value={field.value ?? 0}
                                                onChange={field.onChange}
                                                label="Valor a pagar"
                                                fullWidth
                                                size="small"
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                autoFocus
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Controller
                                        name="paidAt"
                                        control={control}
                                        rules={{ required: "Informe a data do pagamento" }}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                label="Data do pagamento"
                                                type="date"
                                                fullWidth
                                                size="small"
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputLabelProps={{ shrink: true }}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        </Box>

                        {/* Feedback dinâmico */}
                        {paidAmountValue > 0 && paidAmountValue <= remainingAmount && (
                            <Alert
                                severity={isPartialPayment ? "info" : "success"}
                                sx={{ py: 0.5, fontSize: "0.85rem" }}
                            >
                                {isPartialPayment ? (
                                    <>
                                        <strong>Pagamento parcial:</strong> restará{" "}
                                        {formatCurrency(remainingAmount - paidAmountValue)} após
                                        este lançamento.
                                    </>
                                ) : (
                                    willCompletePay && (
                                        <>
                                            <strong>Quitação total:</strong> esta parcela será
                                            marcada como paga.
                                        </>
                                    )
                                )}
                            </Alert>
                        )}

                        {error && (
                            <Alert severity="error" onClose={() => setError(null)}>
                                {error}
                            </Alert>
                        )}
                    </Stack>
                </form>
            </DialogContent>

            <DialogActions sx={{ px: 3, py: 2 }}>
                <Button
                    onClick={handleClose}
                    disabled={isSubmitting || loading}
                    color="inherit"
                >
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    form="pay-installment-form"
                    variant="contained"
                    disabled={isSubmitting || loading}
                    startIcon={
                        isSubmitting || loading ? (
                            <CircularProgress size={16} color="inherit" />
                        ) : (
                            <DollarSign size={16} />
                        )
                    }
                >
                    {isSubmitting || loading ? "Processando..." : "Confirmar pagamento"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

// ==============================
// Auxiliares
// ==============================
function SectionTitle({ children, sx }: { children: React.ReactNode; sx?: object }) {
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

function MetricBox({
    label,
    value,
    highlight = false,
}: {
    label: string;
    value: string;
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
                fontWeight={700}
                color={highlight ? "primary.main" : "text.primary"}
            >
                {value}
            </Typography>
        </Box>
    );
}

function formatCurrency(value: number): string {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}