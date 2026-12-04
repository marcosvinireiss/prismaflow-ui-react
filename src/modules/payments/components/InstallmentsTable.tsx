import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    IconButton,
    Tooltip,
    Box,
    Typography,
    Button,
    Stack,
} from "@mui/material";
import { DollarSign, Pencil, AlertCircle } from "lucide-react";
import type { PaymentInstallmentItem } from "../types";
import formatDateBR from "@/utils/format-date";

interface InstallmentsTableProps {
    installments: PaymentInstallmentItem[];
    onPay?: (installmentId: number, remainingAmount: number) => void;
    onEdit?: (installment: PaymentInstallmentItem) => void;
    loading?: boolean;
    readOnly?: boolean;
}

export default function InstallmentsTable({
    installments,
    onPay,
    onEdit,
    loading = false,
    readOnly = false,
}: InstallmentsTableProps) {
    const getInstallmentStatus = (installment: PaymentInstallmentItem) => {
        const isPaid = installment.paidAmount >= installment.amount;
        const isPartiallyPaid =
            installment.paidAmount > 0 && installment.paidAmount < installment.amount;

        // Considera vencida apenas após o fim do dia do vencimento
        const isOverdue =
            !isPaid && installment.dueDate
                ? new Date(`${installment.dueDate.slice(0, 10)}T23:59:59`) < new Date()
                : false;

        return { isPaid, isPartiallyPaid, isOverdue };
    };

    const getRemainingAmount = (installment: PaymentInstallmentItem) => {
        return Math.max(0, installment.amount - installment.paidAmount);
    };

    if (!installments || installments.length === 0) {
        return (
            <Box
                sx={{
                    p: 3,
                    textAlign: "center",
                    border: "1px dashed",
                    borderColor: "divider",
                    borderRadius: 1.5,
                }}
            >
                <Typography variant="body2" color="text.secondary">
                    Nenhuma parcela encontrada
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer
            component={Paper}
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1.5,
            }}
        >
            <Table size="small">
                <TableHead>
                    <TableRow sx={{ bgcolor: "action.hover" }}>
                        <TableCell sx={{ fontWeight: 600, width: 48 }}>#</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Vencimento</TableCell>
                        <TableCell sx={{ fontWeight: 600 }} align="right">
                            Valor
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600 }} align="right">
                            Pago
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600 }} align="right">
                            Restante
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600 }} align="center">
                            Status
                        </TableCell>
                        {!readOnly && (
                            <TableCell sx={{ fontWeight: 600 }} align="right">
                                Ações
                            </TableCell>
                        )}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {installments.map((installment) => {
                        const { isPaid, isPartiallyPaid, isOverdue } =
                            getInstallmentStatus(installment);
                        const remainingAmount = getRemainingAmount(installment);

                        return (
                            <TableRow
                                key={installment.id}
                                sx={{
                                    "&:last-child td": { borderBottom: 0 },
                                    "&:hover": { bgcolor: "action.hover" },
                                }}
                            >
                                {/* Sequência */}
                                <TableCell>
                                    <Typography variant="body2" fontWeight={600} color="text.secondary">
                                        {installment.sequence}
                                    </Typography>
                                </TableCell>

                                {/* Data de Vencimento */}
                                <TableCell>
                                    <Stack direction="row" alignItems="center" spacing={0.75}>
                                        <Typography
                                            variant="body2"
                                            color={isOverdue ? "error.main" : "text.primary"}
                                            fontWeight={isOverdue ? 600 : 400}
                                            sx={{ fontVariantNumeric: "tabular-nums" }}
                                        >
                                            {formatDateBR(installment.dueDate)}
                                        </Typography>
                                        {isOverdue && (
                                            <Tooltip title="Parcela vencida">
                                                <AlertCircle size={14} color="#d32f2f" />
                                            </Tooltip>
                                        )}
                                    </Stack>
                                </TableCell>

                                {/* Valor */}
                                <TableCell align="right">
                                    <Typography
                                        variant="body2"
                                        sx={{ fontVariantNumeric: "tabular-nums" }}
                                    >
                                        {formatCurrency(installment.amount)}
                                    </Typography>
                                </TableCell>

                                {/* Valor Pago */}
                                <TableCell align="right">
                                    <Typography
                                        variant="body2"
                                        color={
                                            isPaid
                                                ? "success.main"
                                                : isPartiallyPaid
                                                    ? "warning.main"
                                                    : "text.secondary"
                                        }
                                        fontWeight={installment.paidAmount > 0 ? 600 : 400}
                                        sx={{ fontVariantNumeric: "tabular-nums" }}
                                    >
                                        {formatCurrency(installment.paidAmount)}
                                    </Typography>
                                </TableCell>

                                {/* Valor Restante */}
                                <TableCell align="right">
                                    <Typography
                                        variant="body2"
                                        color={remainingAmount > 0 ? "text.primary" : "text.disabled"}
                                        fontWeight={remainingAmount > 0 ? 600 : 400}
                                        sx={{ fontVariantNumeric: "tabular-nums" }}
                                    >
                                        {formatCurrency(remainingAmount)}
                                    </Typography>
                                </TableCell>

                                {/* Status */}
                                <TableCell align="center">
                                    {isPaid ? (
                                        <Chip
                                            label="Paga"
                                            color="success"
                                            size="small"
                                            variant="outlined"
                                        />
                                    ) : isPartiallyPaid ? (
                                        <Chip
                                            label="Parcial"
                                            color="warning"
                                            size="small"
                                            variant="outlined"
                                        />
                                    ) : isOverdue ? (
                                        <Chip
                                            label="Vencida"
                                            color="error"
                                            size="small"
                                            variant="filled"
                                        />
                                    ) : (
                                        <Chip
                                            label="Pendente"
                                            color="default"
                                            size="small"
                                            variant="outlined"
                                        />
                                    )}
                                </TableCell>

                                {/* Ações */}
                                {!readOnly && (
                                    <TableCell align="right">
                                        <Stack
                                            direction="row"
                                            spacing={0.5}
                                            justifyContent="flex-end"
                                            alignItems="center"
                                        >
                                            {!isPaid && onPay && (
                                                <Tooltip
                                                    title={`Registrar pagamento de ${formatCurrency(remainingAmount)}`}
                                                >
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        color="primary"
                                                        startIcon={<DollarSign size={13} />}
                                                        onClick={() =>
                                                            onPay(installment.id, remainingAmount)
                                                        }
                                                        disabled={loading}
                                                        sx={{
                                                            py: 0.25,
                                                            px: 1,
                                                            minWidth: "auto",
                                                            fontSize: "0.75rem",
                                                        }}
                                                    >
                                                        Pagar
                                                    </Button>
                                                </Tooltip>
                                            )}

                                            {onEdit && (
                                                <Tooltip title="Editar parcela">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => onEdit(installment)}
                                                        disabled={loading}
                                                    >
                                                        <Pencil size={15} />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                        </Stack>
                                    </TableCell>
                                )}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}