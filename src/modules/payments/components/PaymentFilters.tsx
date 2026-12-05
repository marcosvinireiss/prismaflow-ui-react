import {
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { SlidersHorizontal, X } from "lucide-react";
import {
    type PaymentMethod,
    PaymentMethodLabels,
    type PaymentStatus,
    PaymentStatusLabels,
} from "../types";

interface PaymentFiltersProps {
    status: PaymentStatus | "";
    method: PaymentMethod | "";
    sortOrder: "asc" | "desc";
    dateRange: { start: string; end: string };
    clientSearch: string;
    hasOverdueInstallments?: boolean;
    isPartiallyPaid?: boolean;
    dueDaysAhead?: number;

    onStatusChange: (status: PaymentStatus | "") => void;
    onMethodChange: (method: PaymentMethod | "") => void;
    onSortOrderChange: (sortOrder: "asc" | "desc") => void;
    onDateChange: (dateRange: { start: string; end: string }) => void;
    onClientSearchChange: (clientSearch: string) => void;
    onOverdueChange?: (checked: boolean) => void;
    onPartiallyPaidChange?: (checked: boolean) => void;
    onDueDaysChange?: (days: number | undefined) => void;
}

export default function PaymentFilters({
    status,
    method,
    sortOrder,
    dateRange,
    clientSearch,
    hasOverdueInstallments,
    isPartiallyPaid,
    dueDaysAhead,
    onStatusChange,
    onMethodChange,
    onSortOrderChange,
    onDateChange,
    onClientSearchChange,
    onOverdueChange,
    onPartiallyPaidChange,
    onDueDaysChange,
}: PaymentFiltersProps) {
    const installmentOnlyFiltersActive =
        Boolean(hasOverdueInstallments) || dueDaysAhead !== undefined;
    const methodBlocksInstallmentFilters =
        method !== "" && method !== "INSTALLMENT";
    const dueDaysDisabled = hasOverdueInstallments === true;
    const overdueDisabled = dueDaysAhead !== undefined;

    const handleClearFilters = () => {
        onStatusChange("");
        onMethodChange("");
        onSortOrderChange("desc");
        onDateChange({ start: "", end: "" });
        onClientSearchChange("");
        onOverdueChange?.(false);
        onPartiallyPaidChange?.(false);
        onDueDaysChange?.(undefined);
    };

    const hasActiveFilters = Boolean(
        status ||
        method ||
        sortOrder === "asc" ||
        dateRange.start ||
        dateRange.end ||
        clientSearch ||
        hasOverdueInstallments ||
        isPartiallyPaid ||
        dueDaysAhead !== undefined
    );

    return (
        <Paper
            elevation={0}
            sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Stack spacing={2}>
                {/* Cabeçalho */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={1}
                >
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <SlidersHorizontal size={16} style={{ opacity: 0.75 }} />
                        <Typography
                            variant="subtitle2"
                            fontWeight={600}
                            color="text.primary"
                        >
                            Filtros
                        </Typography>
                    </Stack>

                    {hasActiveFilters && (
                        <Button
                            size="small"
                            variant="outlined"
                            onClick={handleClearFilters}
                            startIcon={<X size={14} />}
                            sx={{
                                color: "text.secondary",
                                borderColor: "divider",
                                "&:hover": {
                                    borderColor: "text.secondary",
                                    bgcolor: "action.hover",
                                },
                            }}
                        >
                            Limpar filtros
                        </Button>
                    )}
                </Stack>

                {/* Filtros Básicos */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            md: "150px 185px 215px 1fr",
                        },
                        gap: 2,
                        alignItems: "start",
                    }}
                >
                    <TextField
                        select
                        size="small"
                        label="Status"
                        value={status}
                        onChange={(e) =>
                            onStatusChange(e.target.value as PaymentStatus | "")
                        }
                        fullWidth
                    >
                        <MenuItem value="">Todos</MenuItem>
                        {Object.entries(PaymentStatusLabels).map(([key, label]) => (
                            <MenuItem key={key} value={key}>
                                {label}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        size="small"
                        label="Método"
                        value={method}
                        onChange={(e) =>
                            onMethodChange(e.target.value as PaymentMethod | "")
                        }
                        fullWidth
                    >
                        <MenuItem value="">Todos</MenuItem>
                        {Object.entries(PaymentMethodLabels).map(([key, label]) => (
                            <MenuItem
                                key={key}
                                value={key}
                                disabled={
                                    installmentOnlyFiltersActive && key !== "INSTALLMENT"
                                }
                            >
                                {label}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        size="small"
                        label="Ordenação"
                        value={sortOrder}
                        onChange={(e) =>
                            onSortOrderChange(e.target.value as "asc" | "desc")
                        }
                        fullWidth
                    >
                        <MenuItem value="desc">Mais recentes primeiro</MenuItem>
                        <MenuItem value="asc">Mais antigos primeiro</MenuItem>
                    </TextField>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                        alignItems="center"
                        sx={{
                            gridColumn: {
                                xs: "1",
                                sm: "1 / -1",
                                md: "auto",
                            },
                        }}
                    >
                        <TextField
                            size="small"
                            label="Data início"
                            type="date"
                            value={dateRange.start}
                            onChange={(e) =>
                                onDateChange({ ...dateRange, start: e.target.value })
                            }
                            slotProps={{ inputLabel: { shrink: true } }}
                            fullWidth
                        />
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ px: 0.5, flexShrink: 0 }}
                        >
                            até
                        </Typography>
                        <TextField
                            size="small"
                            label="Data fim"
                            type="date"
                            value={dateRange.end}
                            onChange={(e) =>
                                onDateChange({ ...dateRange, end: e.target.value })
                            }
                            slotProps={{ inputLabel: { shrink: true } }}
                            fullWidth
                        />
                    </Stack>
                </Box>

                {/* Filtros Avançados */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            md: "repeat(3, 1fr)",
                        },
                        gap: 2,
                        alignItems: "center",
                        pt: 1.5,
                        borderTop: "1px dashed",
                        borderColor: "divider",
                    }}
                >
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={Boolean(hasOverdueInstallments)}
                                onChange={(e) => onOverdueChange?.(e.target.checked)}
                                size="small"
                                disabled={
                                    overdueDisabled || methodBlocksInstallmentFilters
                                }
                            />
                        }
                        label={
                            <Typography variant="body2" color="text.primary">
                                Com parcelas vencidas
                            </Typography>
                        }
                        sx={{ m: 0 }}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={Boolean(isPartiallyPaid)}
                                onChange={(e) =>
                                    onPartiallyPaidChange?.(e.target.checked)
                                }
                                size="small"
                            />
                        }
                        label={
                            <Typography variant="body2" color="text.primary">
                                Parcialmente pagos
                            </Typography>
                        }
                        sx={{ m: 0 }}
                    />

                    <TextField
                        size="small"
                        type="number"
                        label="Vence nos próximos (dias)"
                        placeholder="Ex.: 7"
                        value={dueDaysAhead ?? ""}
                        disabled={dueDaysDisabled || methodBlocksInstallmentFilters}
                        onChange={(e) => {
                            const value = e.target.value;
                            onDueDaysChange?.(value !== "" ? Number(value) : undefined);
                        }}
                        slotProps={{
                            htmlInput: { min: 0, max: 365 },
                        }}
                        fullWidth
                        helperText={
                            methodBlocksInstallmentFilters
                                ? "Disponível apenas para vendas parceladas"
                                : dueDaysDisabled
                                    ? "Desmarque parcelas vencidas para usar este campo"
                                    : "Ex.: 7 para vencimentos nos próximos 7 dias"
                        }
                    />
                </Box>
            </Stack>
        </Paper>
    );
}