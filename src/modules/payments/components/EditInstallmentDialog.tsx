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
import { useState, useEffect } from "react";
import { Pencil, X } from "lucide-react";
import CurrencyInput from "@/components/imask/CurrencyInput";
import type { PaymentInstallmentItem } from "../types";

interface EditInstallmentFormValues {
    sequence: number;
    amount: number;
    dueDate: string;
}

interface EditInstallmentDialogProps {
    open: boolean;
    installment: PaymentInstallmentItem | null;
    onClose: () => void;
    onConfirm: (
        installmentId: number,
        data: {
            sequence?: number;
            amount?: number;
            dueDate?: string;
        }
    ) => Promise<void>;
    loading?: boolean;
}

export default function EditInstallmentDialog({
    open,
    installment,
    onClose,
    onConfirm,
    loading = false,
}: EditInstallmentDialogProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { control, handleSubmit, reset } = useForm<EditInstallmentFormValues>({
        defaultValues: {
            sequence: 1,
            amount: 0,
            dueDate: "",
        },
    });

    useEffect(() => {
        if (installment && open) {
            reset({
                sequence: installment.sequence,
                amount: installment.amount,
                dueDate: installment.dueDate
                    ? new Date(installment.dueDate).toISOString().split("T")[0]
                    : "",
            });
            setError(null);
        }
    }, [installment, open, reset]);

    const onSubmit = async (data: EditInstallmentFormValues) => {
        if (!installment) return;

        if (data.amount <= 0) {
            setError("O valor da parcela deve ser maior que zero.");
            return;
        }

        if (installment.paidAmount > 0) {
            setError("Não é possível editar uma parcela que já possui pagamentos registrados.");
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            const updateData: {
                sequence?: number;
                amount?: number;
                dueDate?: string;
            } = {};

            if (data.sequence !== installment.sequence) {
                updateData.sequence = data.sequence;
            }

            if (data.amount !== installment.amount) {
                updateData.amount = data.amount;
            }

            const originalDueDate = installment.dueDate
                ? new Date(installment.dueDate).toISOString().split("T")[0]
                : "";

            if (data.dueDate !== originalDueDate) {
                updateData.dueDate = data.dueDate
                    ? new Date(data.dueDate).toISOString()
                    : undefined;
            }

            if (Object.keys(updateData).length === 0) {
                setError("Nenhuma alteração foi feita.");
                setIsSubmitting(false);
                return;
            }

            await onConfirm(installment.id, updateData);
            reset();
            onClose();
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Erro ao atualizar parcela.";
            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        if (!isSubmitting) {
            reset();
            setError(null);
            onClose();
        }
    };

    if (!installment) return null;

    const hasPayments = installment.paidAmount > 0;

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
                <Typography variant="h6" fontWeight={600}>
                    Editar Parcela #{installment.sequence}
                </Typography>

                <IconButton size="small" onClick={handleClose} disabled={isSubmitting}>
                    <X size={18} />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <form onSubmit={handleSubmit(onSubmit)} id="edit-installment-form">
                    <Stack spacing={2.5}>
                        {hasPayments && (
                            <Alert severity="warning" sx={{ fontSize: "0.85rem" }}>
                                Esta parcela já possui{" "}
                                <strong>{formatCurrency(installment.paidAmount)}</strong> pagos e
                                não pode ser editada.
                            </Alert>
                        )}

                        <Box>
                            <Typography
                                variant="caption"
                                fontWeight={600}
                                color="text.secondary"
                                sx={{
                                    textTransform: "uppercase",
                                    letterSpacing: 0.5,
                                    display: "block",
                                    mb: 1.5,
                                }}
                            >
                                Dados da parcela
                            </Typography>

                            <Grid container spacing={1.5}>
                                <Grid size={{ xs: 12, sm: 3 }}>
                                    <Controller
                                        name="sequence"
                                        control={control}
                                        rules={{
                                            required: "Obrigatório",
                                            min: { value: 1, message: "Mín. 1" },
                                        }}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                label="Parcela (#)"
                                                type="number"
                                                fullWidth
                                                size="small"
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                disabled={hasPayments}
                                                inputProps={{ min: 1, step: 1 }}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 4.5 }}>
                                    <Controller
                                        name="amount"
                                        control={control}
                                        rules={{
                                            required: "Informe o valor",
                                            min: { value: 0.01, message: "Maior que zero" },
                                        }}
                                        render={({ field, fieldState }) => (
                                            <CurrencyInput
                                                {...field}
                                                label="Valor"
                                                fullWidth
                                                size="small"
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                disabled={hasPayments}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 4.5 }}>
                                    <Controller
                                        name="dueDate"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                label="Vencimento"
                                                type="date"
                                                fullWidth
                                                size="small"
                                                disabled={hasPayments}
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputLabelProps={{ shrink: true }}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        </Box>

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
                    form="edit-installment-form"
                    variant="contained"
                    disabled={isSubmitting || loading || hasPayments}
                    startIcon={
                        isSubmitting || loading ? (
                            <CircularProgress size={16} color="inherit" />
                        ) : (
                            <Pencil size={16} />
                        )
                    }
                >
                    {isSubmitting || loading ? "Salvando..." : "Salvar alterações"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}