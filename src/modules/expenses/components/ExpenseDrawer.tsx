import {
    Box,
    Typography,
    Button,
    Divider,
    Grid,
    TextField,
    CircularProgress,
    Stack,
    MenuItem,
} from "@mui/material";
import { useEffect, useRef } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useNotification } from "@/context/NotificationContext";
import EntityDrawer, { type DrawerMode } from "@/components/EntityDrawer";
import type { AxiosError } from "axios";
import type { ApiResponse } from "@/utils/apiResponse";
import { useCreateExpense, useUpdateExpense } from "../hooks/useExpense";
import type {
    Expense,
    CreateExpensePayload,
    UpdateExpensePayload,
    ExpenseStatus,
    PaymentMethod,
} from "../types/expenseTypes";
import { ExpenseStatusLabels, PaymentMethodLabels } from "../types/expenseTypes";
import CurrencyInput from "@/components/imask/CurrencyInput";
import formatDateBR from "@/utils/format-date";

// ==========================
// 🔹 Tipagens e Props
// ==========================
type ExpenseFormValues = {
    description: string;
    amount: number;
    dueDate: string;
    paymentDate?: string;
    paymentMethod?: PaymentMethod | "";
    status?: ExpenseStatus;
};

interface ExpenseDrawerProps {
    open: boolean;
    mode: DrawerMode;
    expense?: Expense | null;
    onClose: () => void;
    onEdit: () => void;
    onDelete: (expense: Expense) => void;
    onCreated: (expense: Expense) => void;
    onUpdated: (expense: Expense) => void;
    onCreateNew: () => void;
}

// ==========================
// 🔹 Componente principal
// ==========================
export default function ExpenseDrawer({
    open,
    mode,
    expense,
    onClose,
    onEdit,
    onDelete,
    onCreated,
    onUpdated,
    onCreateNew,
}: ExpenseDrawerProps) {
    const methods = useForm<ExpenseFormValues>({
        defaultValues: {
            description: "",
            amount: 0,
            dueDate: "",
            paymentDate: "",
            paymentMethod: "",
            status: "SCHEDULED",
        },
    });
    const inputRef = useRef<HTMLInputElement | null>(null);
    const { addNotification } = useNotification();

    const isCreate = mode === "create";
    const isEdit = mode === "edit";
    const isView = mode === "view";

    const { mutateAsync: createExpense, isPending: creating } = useCreateExpense();
    const { mutateAsync: updateExpense, isPending: updating } = useUpdateExpense();

    useEffect(() => {
        if ((isCreate || isEdit) && open) {
            inputRef.current?.focus();
        }
    }, [isCreate, isEdit, open]);

    useEffect(() => {
        if (!open) {
            methods.reset({
                description: "",
                amount: 0,
                dueDate: "",
                paymentDate: "",
                paymentMethod: "",
                status: "SCHEDULED",
            });
            return;
        }

        if ((isEdit || isView) && expense) {
            methods.reset({
                description: expense.description,
                amount: expense.amount,
                dueDate: expense.dueDate?.slice(0, 10) ?? "",
                paymentDate: expense.paymentDate?.slice(0, 10) ?? "",
                paymentMethod: expense.paymentMethod ?? "",
                status: expense.status,
            });
        } else {
            methods.reset({
                description: "",
                amount: 0,
                dueDate: "",
                paymentDate: "",
                paymentMethod: "",
                status: "SCHEDULED",
            });
        }
    }, [open, isCreate, isEdit, isView, expense, methods]);

    const handleSubmit = methods.handleSubmit(async (values) => {
        try {
            const payload = {
                ...values,
                amount: Number(values.amount),
                paymentMethod: values.paymentMethod || undefined,
                paymentDate: values.paymentDate || undefined,
            };

            if (isCreate) {
                const res = await createExpense(payload as CreateExpensePayload);
                if (res?.data) onCreated(res.data);
            } else if (isEdit && expense) {
                const res = await updateExpense({
                    id: expense.id,
                    data: payload as UpdateExpensePayload,
                });
                if (res?.data) onUpdated(res.data);
            }
        } catch (error) {
            const axiosErr = error as AxiosError<ApiResponse<null>>;
            const message =
                axiosErr.response?.data?.message ?? "Erro ao salvar despesa.";
            addNotification(message, "error");
        }
    });

    const drawerTitle = isCreate
        ? "Adicionar despesa"
        : isEdit
            ? "Editar despesa"
            : "Detalhes da despesa";

    return (
        <EntityDrawer
            open={open}
            title={drawerTitle}
            mode={mode}
            onClose={onClose}
            onEdit={onEdit}
            onDelete={expense ? () => onDelete(expense) : undefined}
            createNewLabel="Adicionar nova despesa"
            onCreateNew={() => {
                methods.reset({
                    description: "",
                    amount: 0,
                    dueDate: "",
                    paymentDate: "",
                    paymentMethod: "",
                    status: "SCHEDULED",
                });
                onCreateNew();
            }}
        >
            {/* 🔸 MODO VIEW */}
            {isView && expense && (
                <Stack spacing={2.5}>
                    {/* 1. Identificação Principal */}
                    <Box>
                        <Typography
                            variant="caption"
                            fontWeight={600}
                            color="text.secondary"
                            sx={{
                                textTransform: "uppercase",
                                letterSpacing: 0.5,
                                display: "block",
                                mb: 0.5,
                            }}
                        >
                            Descrição
                        </Typography>
                        <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
                            {expense.description}
                        </Typography>
                    </Box>

                    {/* 2. Destaques (Valor e Vencimento) */}
                    <Box>
                        <SectionTitle>Resumo</SectionTitle>
                        <Grid container spacing={1}>
                            <Grid size={6}>
                                <MetricCard
                                    label="Valor"
                                    value={formatCurrency(expense.amount)}
                                    highlight
                                />
                            </Grid>
                            <Grid size={6}>
                                <MetricCard
                                    label="Vencimento"
                                    value={
                                        expense.dueDate
                                            ? formatDateBR(expense.dueDate)
                                            : "—"
                                    }
                                />
                            </Grid>
                        </Grid>
                    </Box>

                    {/* 3. Pagamento */}
                    <Box>
                        <SectionTitle>Pagamento</SectionTitle>
                        <Stack
                            spacing={1}
                            divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                        >
                            <Row
                                label="Status"
                                value={ExpenseStatusLabels[expense.status]}
                            />
                            <Row
                                label="Forma de pagamento"
                                value={
                                    expense.paymentMethod
                                        ? PaymentMethodLabels[expense.paymentMethod]
                                        : null
                                }
                            />
                            <Row
                                label="Data de pagamento"
                                value={
                                    expense.paymentDate
                                        ? formatDateBR(expense.paymentDate)
                                        : null
                                }
                            />
                        </Stack>
                    </Box>
                </Stack>
            )}

            {/* 🔸 MODO CREATE / EDIT */}
            {(isCreate || isEdit) && (
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2.5}>
                            {/* Dados Principais */}
                            <Box>
                                <SectionTitle>Dados da despesa</SectionTitle>
                                <Stack spacing={2}>
                                    <Box>
                                        <Typography variant="body2" fontWeight={500} mb={0.75}>
                                            Descrição
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            inputRef={inputRef}
                                            size="small"
                                            {...methods.register("description", { required: true })}
                                            placeholder="Ex: Aluguel, energia elétrica..."
                                        />
                                    </Box>

                                    <Box>
                                        <Typography variant="body2" fontWeight={500} mb={0.75}>
                                            Valor (R$)
                                        </Typography>
                                        <CurrencyInput
                                            fullWidth
                                            size="small"
                                            value={methods.watch("amount") ?? 0}
                                            onChange={(v) =>
                                                methods.setValue("amount", v, {
                                                    shouldValidate: true,
                                                })
                                            }
                                            placeholder="0,00"
                                        />
                                    </Box>

                                    <Box>
                                        <Typography variant="body2" fontWeight={500} mb={0.75}>
                                            Vencimento
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            type="date"
                                            {...methods.register("dueDate", { required: true })}
                                        />
                                    </Box>
                                </Stack>
                            </Box>

                            <Divider />

                            {/* Pagamento */}
                            <Box>
                                <SectionTitle>Pagamento</SectionTitle>
                                <Stack spacing={2}>
                                    <Box>
                                        <Typography variant="body2" fontWeight={500} mb={0.75}>
                                            Status
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            select
                                            value={methods.watch("status") ?? "SCHEDULED"}
                                            {...methods.register("status")}
                                            onChange={(e) =>
                                                methods.setValue(
                                                    "status",
                                                    e.target.value as ExpenseStatus,
                                                    { shouldValidate: true }
                                                )
                                            }
                                        >
                                            {Object.entries(ExpenseStatusLabels).map(
                                                ([value, label]) => (
                                                    <MenuItem key={value} value={value}>
                                                        {label}
                                                    </MenuItem>
                                                )
                                            )}
                                        </TextField>
                                    </Box>

                                    <Box>
                                        <Typography variant="body2" fontWeight={500} mb={0.75}>
                                            Forma de pagamento
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            select
                                            defaultValue=""
                                            {...methods.register("paymentMethod")}
                                        >
                                            <MenuItem value="">Nenhuma</MenuItem>
                                            {Object.entries(PaymentMethodLabels).map(
                                                ([value, label]) => (
                                                    <MenuItem key={value} value={value}>
                                                        {label}
                                                    </MenuItem>
                                                )
                                            )}
                                        </TextField>
                                    </Box>

                                    <Box>
                                        <Typography variant="body2" fontWeight={500} mb={0.75}>
                                            Data de pagamento
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            type="date"
                                            {...methods.register("paymentDate")}
                                        />
                                    </Box>
                                </Stack>
                            </Box>

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                disabled={creating || updating}
                                startIcon={
                                    creating || updating ? (
                                        <CircularProgress size={18} color="inherit" />
                                    ) : undefined
                                }
                            >
                                {isCreate
                                    ? creating
                                        ? "Criando..."
                                        : "Criar despesa"
                                    : updating
                                        ? "Salvando..."
                                        : "Salvar alterações"}
                            </Button>
                        </Stack>
                    </form>
                </FormProvider>
            )}
        </EntityDrawer>
    );
}

// ==========================
// 🔹 Subcomponentes auxiliares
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

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}