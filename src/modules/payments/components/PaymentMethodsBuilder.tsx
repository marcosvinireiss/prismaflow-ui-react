import {
    Box,
    Button,
    Divider,
    Grid,
    IconButton,
    MenuItem,
    Stack,
    TextField,
    Tooltip,
    Typography,
} from "@mui/material";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext, useWatch, Controller } from "react-hook-form";
import { useEffect, useMemo, useRef } from "react";
import CurrencyInput from "@/components/imask/CurrencyInput";
import { PaymentMethodLabels } from "../types/paymentEnums";
import type { PaymentMethod } from "../types/paymentEnums";
import type { PaymentFormValues, PaymentMethodFormItem } from "../types/paymentFormTypes";

const MAX_PAYMENT_METHODS = 2;
const TODAY = new Date().toISOString().split("T")[0];

const INSTALLMENT_METHODS: PaymentMethod[] = ["INSTALLMENT"];
const isInstallmentMethod = (method: PaymentMethod) => INSTALLMENT_METHODS.includes(method);

const buildMethodDraft = (
    method: PaymentMethod,
    amount: number
): PaymentMethodFormItem => ({
    _key: crypto.randomUUID(),
    method,
    amount,
    ...(isInstallmentMethod(method)
        ? {
            installments: 1,
            firstDueDate: TODAY,
        }
        : {
            paidAt: TODAY,
        }),
});

export default function PaymentMethodsBuilder() {
    const {
        control,
        setValue,
        formState: { errors },
    } = useFormContext<PaymentFormValues>();

    const { fields, append, remove } = useFieldArray({
        control,
        name: "methods",
    });

    const total = useWatch({ control, name: "total" });
    const discount = useWatch({ control, name: "discount" });
    const watchedMethods = useWatch({ control, name: "methods" });
    const rawTotal = Number(total) || 0;
    const payableTotal = Math.max(0, rawTotal - (Number(discount) || 0));

    const usedTypes = useMemo(
        () => new Set(watchedMethods?.map((m) => m.method) ?? []),
        [watchedMethods]
    );

    const methodsSum = useMemo(
        () => watchedMethods?.reduce((acc, m) => acc + (Number(m.amount) || 0), 0) ?? 0,
        [watchedMethods]
    );
    const previousPayableTotalRef = useRef<number | null>(null);

    useEffect(() => {
        const previousPayableTotal = previousPayableTotalRef.current;
        previousPayableTotalRef.current = payableTotal;

        if (fields.length !== 1) return;
        if (previousPayableTotal !== null && Math.abs(previousPayableTotal - payableTotal) <= 0.01) {
            return;
        }

        const currentAmount = Number(watchedMethods?.[0]?.amount) || 0;
        if (Math.abs(currentAmount - payableTotal) <= 0.01) return;

        setValue("methods.0.amount", Number(payableTotal.toFixed(2)), {
            shouldDirty: true,
            shouldValidate: true,
        });
    }, [fields.length, payableTotal, setValue, watchedMethods]);

    const difference = payableTotal - methodsSum;
    const isBalanced = Math.abs(difference) <= 0.01;
    const canAddMethod = fields.length < MAX_PAYMENT_METHODS;

    const handleAddMethod = () => {
        if (!canAddMethod) return;

        const availableMethod = (Object.keys(PaymentMethodLabels) as PaymentMethod[]).find(
            (m) => !usedTypes.has(m)
        );

        if (!availableMethod) return;

        append(
            buildMethodDraft(
                availableMethod,
                fields.length === 0
                    ? Number(payableTotal.toFixed(2))
                    : Math.max(0, Number(difference.toFixed(2)))
            )
        );
    };

    return (
        <Stack spacing={2.5}>
            {/* 1. Resumo de Valores e Desconto */}
            <Box>
                <SectionTitle>Valores e desconto</SectionTitle>
                <Box
                    sx={{
                        p: 2,
                        borderRadius: 1.5,
                        bgcolor: "action.hover",
                    }}
                >
                    <Grid container spacing={1.5} alignItems="center">
                        <Grid size={{ xs: 6, sm: 4 }}>
                            <Typography variant="caption" color="text.secondary" display="block">
                                Total bruto
                            </Typography>
                            <Typography variant="subtitle1" fontWeight={600}>
                                {formatCurrency(rawTotal)}
                            </Typography>
                        </Grid>

                        <Grid size={{ xs: 6, sm: 4 }}>
                            <Typography variant="caption" color="text.secondary" display="block">
                                Total a pagar
                            </Typography>
                            <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                                {formatCurrency(payableTotal)}
                            </Typography>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 4 }}>
                            <Controller
                                name="discount"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <CurrencyInput
                                        value={typeof field.value === "number" ? field.value : 0}
                                        onChange={(value) =>
                                            field.onChange(Math.min(value, rawTotal))
                                        }
                                        label="Desconto"
                                        fullWidth
                                        size="small"
                                        sx={{ bgcolor: "background.paper" }}
                                        error={!!fieldState.error}
                                        helperText={fieldState.error?.message}
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Box>
            </Box>

            <Divider />

            {/* 2. Formas de Pagamento */}
            <Box>
                <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1.5}>
                    <SectionTitle sx={{ mb: 0 }}>
                        Formas de pagamento ({fields.length}/{MAX_PAYMENT_METHODS})
                    </SectionTitle>

                    <Tooltip
                        title={
                            !canAddMethod
                                ? `Limite de ${MAX_PAYMENT_METHODS} métodos atingido`
                                : usedTypes.size === Object.keys(PaymentMethodLabels).length
                                    ? "Todos os métodos já foram adicionados"
                                    : ""
                        }
                    >
                        <span>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<Plus size={14} />}
                                onClick={handleAddMethod}
                                disabled={
                                    !canAddMethod ||
                                    usedTypes.size === Object.keys(PaymentMethodLabels).length
                                }
                            >
                                Adicionar método
                            </Button>
                        </span>
                    </Tooltip>
                </Stack>

                <Stack spacing={2}>
                    {fields.map((field, index) => {
                        const methodValue = watchedMethods?.[index]?.method;
                        const isInstallment = methodValue
                            ? isInstallmentMethod(methodValue)
                            : false;
                        const fieldError = errors.methods?.[index];
                        const installments = Number(watchedMethods?.[index]?.installments) || 0;
                        const amount = Number(watchedMethods?.[index]?.amount) || 0;
                        const installmentAmount =
                            isInstallment && installments > 0 ? amount / installments : 0;

                        return (
                            <Box
                                key={field.id}
                                sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 1.5,
                                    p: 2,
                                }}
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    mb={1.5}
                                >
                                    <Typography
                                        variant="caption"
                                        fontWeight={600}
                                        color="text.secondary"
                                        sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                                    >
                                        Método {index + 1}
                                    </Typography>

                                    {fields.length > 1 && (
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => remove(index)}
                                            aria-label="Remover método"
                                        >
                                            <Trash2 size={15} />
                                        </IconButton>
                                    )}
                                </Stack>

                                <Stack spacing={2}>
                                    {/* Linha 1: Tipo e Valor lado a lado */}
                                    <Grid container spacing={1.5}>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`methods.${index}.method`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        select
                                                        label="Forma de pagamento"
                                                        fullWidth
                                                        size="small"
                                                        error={!!fieldError?.method}
                                                        helperText={fieldError?.method?.message}
                                                        value={field.value ?? ""}
                                                        onChange={(event) => {
                                                            const nextMethod = event.target
                                                                .value as PaymentMethod;
                                                            field.onChange(nextMethod);

                                                            if (isInstallmentMethod(nextMethod)) {
                                                                setValue(
                                                                    `methods.${index}.paidAt`,
                                                                    undefined,
                                                                    {
                                                                        shouldDirty: true,
                                                                        shouldValidate: true,
                                                                    }
                                                                );
                                                                setValue(
                                                                    `methods.${index}.installments`,
                                                                    Number(
                                                                        watchedMethods?.[index]
                                                                            ?.installments
                                                                    ) || 1,
                                                                    {
                                                                        shouldDirty: true,
                                                                        shouldValidate: true,
                                                                    }
                                                                );
                                                                setValue(
                                                                    `methods.${index}.firstDueDate`,
                                                                    watchedMethods?.[index]
                                                                        ?.firstDueDate || TODAY,
                                                                    {
                                                                        shouldDirty: true,
                                                                        shouldValidate: true,
                                                                    }
                                                                );
                                                                return;
                                                            }

                                                            setValue(
                                                                `methods.${index}.installments`,
                                                                undefined,
                                                                {
                                                                    shouldDirty: true,
                                                                    shouldValidate: true,
                                                                }
                                                            );
                                                            setValue(
                                                                `methods.${index}.firstDueDate`,
                                                                undefined,
                                                                {
                                                                    shouldDirty: true,
                                                                    shouldValidate: true,
                                                                }
                                                            );
                                                            setValue(
                                                                `methods.${index}.paidAt`,
                                                                watchedMethods?.[index]?.paidAt ||
                                                                TODAY,
                                                                {
                                                                    shouldDirty: true,
                                                                    shouldValidate: true,
                                                                }
                                                            );
                                                        }}
                                                    >
                                                        {(
                                                            Object.entries(
                                                                PaymentMethodLabels
                                                            ) as [PaymentMethod, string][]
                                                        ).map(([key, label]) => (
                                                            <MenuItem
                                                                key={key}
                                                                value={key}
                                                                disabled={
                                                                    usedTypes.has(key) &&
                                                                    watchedMethods?.[index]
                                                                        ?.method !== key
                                                                }
                                                            >
                                                                {label}
                                                            </MenuItem>
                                                        ))}
                                                    </TextField>
                                                )}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`methods.${index}.amount`}
                                                control={control}
                                                render={({ field, fieldState }) => (
                                                    <CurrencyInput
                                                        value={field.value ?? 0}
                                                        onChange={field.onChange}
                                                        label="Valor"
                                                        fullWidth
                                                        size="small"
                                                        error={!!fieldState.error}
                                                        helperText={fieldState.error?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                    </Grid>

                                    {/* Data do pagamento — métodos à vista */}
                                    {!isInstallment && (
                                        <Controller
                                            name={`methods.${index}.paidAt`}
                                            control={control}
                                            rules={{ required: "Informe a data do pagamento" }}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    type="date"
                                                    label="Data do pagamento"
                                                    fullWidth
                                                    size="small"
                                                    InputLabelProps={{ shrink: true }}
                                                    error={!!fieldError?.paidAt}
                                                    helperText={fieldError?.paidAt?.message}
                                                    value={field.value ?? TODAY}
                                                />
                                            )}
                                        />
                                    )}

                                    {/* Campos exclusivos de carnê */}
                                    {isInstallment && (
                                        <Box
                                            sx={{
                                                p: 1.5,
                                                borderRadius: 1.5,
                                                bgcolor: "action.hover",
                                            }}
                                        >
                                            <Grid container spacing={1.5}>
                                                <Grid size={{ xs: 12, sm: 6 }}>
                                                    <Controller
                                                        name={`methods.${index}.installments`}
                                                        control={control}
                                                        render={({ field }) => (
                                                            <TextField
                                                                {...field}
                                                                type="number"
                                                                label="Parcelas"
                                                                fullWidth
                                                                size="small"
                                                                sx={{ bgcolor: "background.paper" }}
                                                                inputProps={{
                                                                    min: 1,
                                                                    max: 99,
                                                                    step: 1,
                                                                }}
                                                                error={!!fieldError?.installments}
                                                                helperText={
                                                                    fieldError?.installments
                                                                        ?.message
                                                                }
                                                                value={field.value ?? 1}
                                                                onChange={(event) =>
                                                                    field.onChange(
                                                                        Number(
                                                                            event.target.value
                                                                        ) || 1
                                                                    )
                                                                }
                                                            />
                                                        )}
                                                    />
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6 }}>
                                                    <Controller
                                                        name={`methods.${index}.firstDueDate`}
                                                        control={control}
                                                        rules={{
                                                            required:
                                                                "Informe o primeiro vencimento",
                                                        }}
                                                        render={({ field }) => (
                                                            <TextField
                                                                {...field}
                                                                type="date"
                                                                label="1º Vencimento"
                                                                fullWidth
                                                                size="small"
                                                                sx={{ bgcolor: "background.paper" }}
                                                                InputLabelProps={{ shrink: true }}
                                                                error={!!fieldError?.firstDueDate}
                                                                helperText={
                                                                    fieldError?.firstDueDate
                                                                        ?.message
                                                                }
                                                                value={field.value ?? TODAY}
                                                            />
                                                        )}
                                                    />
                                                </Grid>
                                            </Grid>

                                            {installments > 0 && (
                                                <Typography
                                                    variant="caption"
                                                    fontWeight={600}
                                                    color="primary.main"
                                                    display="block"
                                                    sx={{ mt: 1 }}
                                                >
                                                    Simulação: {installments}x de{" "}
                                                    {formatCurrency(installmentAmount)}
                                                </Typography>
                                            )}
                                        </Box>
                                    )}
                                </Stack>
                            </Box>
                        );
                    })}
                </Stack>
            </Box>

            {/* 3. Conferência da Soma */}
            {fields.length > 0 && (
                <Box
                    sx={{
                        p: 1.5,
                        borderRadius: 1.5,
                        bgcolor: isBalanced ? "success.50" : "error.50",
                        border: "1px solid",
                        borderColor: isBalanced ? "success.200" : "error.200",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Typography variant="body2" fontWeight={500}>
                        Total distribuído
                    </Typography>

                    <Box textAlign="right">
                        <Typography
                            variant="subtitle2"
                            fontWeight={700}
                            color={isBalanced ? "success.main" : "error.main"}
                        >
                            {formatCurrency(methodsSum)}
                        </Typography>
                        <Typography
                            variant="caption"
                            color={isBalanced ? "success.main" : "error.main"}
                        >
                            {isBalanced
                                ? "Valor fechado"
                                : difference > 0
                                    ? `Faltam ${formatCurrency(difference)}`
                                    : `Excede em ${formatCurrency(Math.abs(difference))}`}
                        </Typography>
                    </Box>
                </Box>
            )}
        </Stack>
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

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}