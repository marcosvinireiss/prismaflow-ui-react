import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Box,
    Skeleton,
    TablePagination,
    Paper,
    Card,
    CardContent,
    Divider,
    Checkbox,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

// ==========================
// 🔹 Tipagens
// ==========================
export type ColumnDef<T extends object> = {
    key: keyof T | string;
    label: string;
    width?: number | string;
    maxWidth?: number | string;
    align?: "left" | "right" | "center";
    render?: (row: T) => React.ReactNode;
};

type TableComponentProps<T extends object> = {
    columns: ColumnDef<T>[];
    rows: T[];
    loading?: boolean;
    total: number;
    page: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (size: number) => void;
    onRowClick?: (id: string | number, row: T) => void;
    customActionsMenu?: (row: T) => ReactNode;
    getRowId?: (row: T, index: number) => string | number;
    selectable?: boolean;
    selectedRows?: (string | number)[];
    onSelectRow?: (id: string | number, checked: boolean) => void;
    onSelectAll?: (checked: boolean, currentPageIds: (string | number)[]) => void;
    isRowDisabled?: (row: T) => boolean;
};

// ==========================
// 🔹 Componente principal
// ==========================
export default function TableComponent<T extends object>({
    columns,
    rows,
    loading = false,
    total,
    page,
    pageSize,
    onPageChange,
    onPageSizeChange,
    onRowClick,
    customActionsMenu,
    getRowId,
    selectable = false,
    selectedRows = [],
    onSelectRow,
    onSelectAll,
    isRowDisabled,
}: TableComponentProps<T>) {
    const pageRowIds = rows.map((r, i) => (getRowId ? getRowId(r, i) : i));
    const allSelected =
        pageRowIds.length > 0 && pageRowIds.every((id) => selectedRows.includes(id));
    const someSelected = pageRowIds.some((id) => selectedRows.includes(id));

    const hasCustomActions = Boolean(customActionsMenu);
    const totalColSpan =
        columns.length + (selectable ? 1 : 0) + (hasCustomActions ? 1 : 0);

    return (
        <Paper
            elevation={0}
            sx={{
                width: "100%",
                maxWidth: "100%",
                border: { xs: "none", sm: "1px solid" },
                borderColor: { sm: "divider" },
                borderRadius: 2,
                overflow: "hidden",
                bgcolor: { xs: "transparent", sm: "background.paper" },
            }}
        >
            {/* ========================== */}
            {/* 🔹 Tabela (Desktop / Tablet) */}
            {/* ========================== */}
            <TableContainer
                sx={{
                    width: "100%",
                    overflowX: "hidden",
                    display: { xs: "none", sm: "block" },
                }}
            >
                <Table
                    size="small"
                    sx={{
                        width: "100%",
                        tableLayout: "fixed",
                        "& th, & td": {
                            px: { xs: 1.5, sm: 2 },
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                        },
                    }}
                >
                    {/* Cabeçalho */}
                    <TableHead>
                        <TableRow sx={{ bgcolor: "action.hover" }}>
                            {selectable && (
                                <TableCell padding="checkbox" sx={{ width: 48 }}>
                                    <Checkbox
                                        size="small"
                                        checked={allSelected}
                                        indeterminate={someSelected && !allSelected}
                                        onChange={(e) =>
                                            onSelectAll?.(e.target.checked, pageRowIds)
                                        }
                                    />
                                </TableCell>
                            )}

                            {columns.map((col) => (
                                <TableCell
                                    key={String(col.key)}
                                    align={col.align || "left"}
                                    title={col.label}
                                    sx={{
                                        width: col.width,
                                        maxWidth: col.maxWidth,
                                        py: 1.25,
                                    }}
                                >
                                    <Typography
                                        variant="caption"
                                        fontWeight={600}
                                        color="text.secondary"
                                        noWrap
                                        sx={{
                                            display: "block",
                                            textTransform: "uppercase",
                                            letterSpacing: 0.4,
                                        }}
                                    >
                                        {col.label}
                                    </Typography>
                                </TableCell>
                            ))}

                            {hasCustomActions && (
                                <TableCell align="right" sx={{ width: 96, py: 1.25 }}>
                                    <Typography
                                        variant="caption"
                                        fontWeight={600}
                                        color="text.secondary"
                                        noWrap
                                        sx={{
                                            display: "block",
                                            textTransform: "uppercase",
                                            letterSpacing: 0.4,
                                        }}
                                    >
                                        Ações
                                    </Typography>
                                </TableCell>
                            )}
                        </TableRow>
                    </TableHead>

                    {/* Corpo */}
                    <TableBody>
                        {/* Estado de Loading */}
                        {loading &&
                            Array.from({ length: Math.min(pageSize, 10) }).map((_, i) => (
                                <TableRow
                                    key={`skeleton-${i}`}
                                    sx={{
                                        bgcolor: i % 2 === 1 ? "action.hover" : "transparent",
                                    }}
                                >
                                    {selectable && (
                                        <TableCell padding="checkbox">
                                            <Skeleton variant="rounded" width={18} height={18} />
                                        </TableCell>
                                    )}
                                    {columns.map((col) => (
                                        <TableCell key={String(col.key)} sx={{ py: 1.5 }}>
                                            <Skeleton variant="text" width="80%" />
                                        </TableCell>
                                    ))}
                                    {hasCustomActions && (
                                        <TableCell align="right" sx={{ py: 1.5 }}>
                                            <Skeleton
                                                variant="circular"
                                                width={24}
                                                height={24}
                                                sx={{ ml: "auto" }}
                                            />
                                        </TableCell>
                                    )}
                                </TableRow>
                            ))}

                        {/* Estado Vazio */}
                        {!loading && rows.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={totalColSpan} sx={{ borderBottom: 0 }}>
                                    <Box
                                        sx={{
                                            textAlign: "center",
                                            py: 6,
                                            color: "text.secondary",
                                        }}
                                    >
                                        <Inbox size={32} style={{ opacity: 0.35, marginBottom: 8 }} />
                                        <Typography variant="body2" fontWeight={500}>
                                            Nenhum registro encontrado
                                        </Typography>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        )}

                        {/* Linhas de Dados com Cores Alternadas */}
                        {!loading &&
                            rows.map((row, rowIndex) => {
                                const rowId = getRowId ? getRowId(row, rowIndex) : rowIndex;
                                const isSelected = selectedRows.includes(rowId);
                                const disabled = isRowDisabled?.(row) ?? false;

                                return (
                                    <TableRow
                                        key={rowId}
                                        selected={isSelected}
                                        onClick={() => !disabled && onRowClick?.(rowId, row)}
                                        sx={(theme) => {
                                            const isDark = theme.palette.mode === "dark";
                                            const zebraBg = isDark
                                                ? "rgba(255, 255, 255, 0.025)"
                                                : "rgba(15, 23, 42, 0.025)";
                                            const hoverBg = isDark
                                                ? "rgba(255, 255, 255, 0.06)"
                                                : "rgba(15, 23, 42, 0.045)";

                                            return {
                                                cursor:
                                                    onRowClick && !disabled ? "pointer" : "default",
                                                opacity: disabled ? 0.5 : 1,
                                                bgcolor: isSelected
                                                    ? alpha(theme.palette.primary.main, 0.12)
                                                    : rowIndex % 2 === 1
                                                        ? zebraBg
                                                        : "transparent",
                                                transition: "background-color 0.15s ease",
                                                "&:hover": {
                                                    bgcolor: isSelected
                                                        ? alpha(theme.palette.primary.main, 0.18)
                                                        : hoverBg,
                                                },
                                                "&:last-child td": { borderBottom: 0 },
                                            };
                                        }}
                                    >
                                        {selectable && (
                                            <TableCell
                                                padding="checkbox"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <Checkbox
                                                    size="small"
                                                    checked={isSelected}
                                                    disabled={disabled}
                                                    onChange={(e) =>
                                                        onSelectRow?.(rowId, e.target.checked)
                                                    }
                                                />
                                            </TableCell>
                                        )}

                                        {columns.map((col) => {
                                            const rawText =
                                                !col.render && col.key in row
                                                    ? String(row[col.key as keyof T] ?? "")
                                                    : undefined;

                                            return (
                                                <TableCell
                                                    key={String(col.key)}
                                                    align={col.align || "left"}
                                                    title={rawText}
                                                    sx={{
                                                        width: col.width,
                                                        maxWidth: col.maxWidth,
                                                        py: 1.5,
                                                        "& > *": {
                                                            maxWidth: "100%",
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                        },
                                                    }}
                                                >
                                                    {col.render ? col.render(row) : rawText ?? ""}
                                                </TableCell>
                                            );
                                        })}

                                        {customActionsMenu && (
                                            <TableCell
                                                align="right"
                                                sx={{ py: 1.5, cursor: "default" }}
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                {customActionsMenu(row)}
                                            </TableCell>
                                        )}
                                    </TableRow>
                                );
                            })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* ========================== */}
            {/* 🔹 Cards (Mobile) */}
            {/* ========================== */}
            <Box
                sx={{
                    display: { xs: "flex", sm: "none" },
                    flexDirection: "column",
                    gap: 1.25,
                }}
            >
                {loading &&
                    Array.from({ length: Math.min(pageSize, 5) }).map((_, i) => (
                        <Card key={`skeleton-card-${i}`} variant="outlined" sx={{ borderRadius: 2 }}>
                            <CardContent>
                                {columns.map((col) => (
                                    <Skeleton key={String(col.key)} variant="text" width="75%" />
                                ))}
                            </CardContent>
                        </Card>
                    ))}

                {!loading && rows.length === 0 && (
                    <Card variant="outlined" sx={{ borderRadius: 2 }}>
                        <CardContent sx={{ textAlign: "center", py: 4, color: "text.secondary" }}>
                            <Inbox size={32} style={{ opacity: 0.35, marginBottom: 8 }} />
                            <Typography variant="body2" fontWeight={500}>
                                Nenhum registro encontrado
                            </Typography>
                        </CardContent>
                    </Card>
                )}

                {!loading &&
                    rows.map((row, rowIndex) => {
                        const rowId = getRowId ? getRowId(row, rowIndex) : rowIndex;
                        const isSelected = selectedRows.includes(rowId);
                        const disabled = isRowDisabled?.(row) ?? false;

                        return (
                            <Card
                                key={`card-${rowId}`}
                                variant="outlined"
                                onClick={() => !disabled && onRowClick?.(rowId, row)}
                                sx={(theme) => ({
                                    borderRadius: 2,
                                    cursor: onRowClick && !disabled ? "pointer" : "default",
                                    opacity: disabled ? 0.5 : 1,
                                    borderColor: isSelected ? "primary.main" : "divider",
                                    bgcolor: isSelected
                                        ? alpha(theme.palette.primary.main, 0.04)
                                        : "background.paper",
                                })}
                            >
                                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                                    {selectable && (
                                        <Box
                                            display="flex"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            mb={1}
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <Checkbox
                                                size="small"
                                                sx={{ ml: -1 }}
                                                checked={isSelected}
                                                disabled={disabled}
                                                onChange={(e) =>
                                                    onSelectRow?.(rowId, e.target.checked)
                                                }
                                            />
                                            {customActionsMenu && customActionsMenu(row)}
                                        </Box>
                                    )}

                                    <Box
                                        sx={{
                                            display: "grid",
                                            gridTemplateColumns: "repeat(2, 1fr)",
                                            gap: 1.25,
                                        }}
                                    >
                                        {columns.map((col, j) => (
                                            <Box key={j} sx={{ minWidth: 0 }}>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                    display="block"
                                                    noWrap
                                                >
                                                    {col.label}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={500}
                                                    noWrap
                                                >
                                                    {col.render
                                                        ? col.render(row)
                                                        : col.key in row
                                                            ? String(row[col.key as keyof T] ?? "")
                                                            : ""}
                                                </Typography>
                                            </Box>
                                        ))}
                                    </Box>

                                    {!selectable && customActionsMenu && (
                                        <>
                                            <Divider sx={{ my: 1.25 }} />
                                            <Box
                                                textAlign="right"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                {customActionsMenu(row)}
                                            </Box>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        );
                    })}
            </Box>

            {/* ========================== */}
            {/* 🔹 Paginação */}
            {/* ========================== */}
            <TablePagination
                component="div"
                count={total}
                page={page}
                onPageChange={(_, newPage) => onPageChange(newPage)}
                rowsPerPage={pageSize}
                onRowsPerPageChange={(e) => onPageSizeChange(parseInt(e.target.value, 10))}
                rowsPerPageOptions={[5, 10, 20, 50]}
                labelRowsPerPage="Linhas por página:"
                sx={{
                    borderTop: { xs: "none", sm: "1px solid" },
                    borderColor: "divider",
                    mt: { xs: 1, sm: 0 },
                    px: { xs: 1, sm: 2 },
                    ".MuiTablePagination-toolbar": {
                        flexDirection: { xs: "column", sm: "row" },
                        alignItems: { xs: "flex-start", sm: "center" },
                        gap: { xs: 1, sm: 0 },
                    },
                }}
            />
        </Paper>
    );
}