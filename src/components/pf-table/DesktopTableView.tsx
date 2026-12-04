import {
    Box,
    Checkbox,
    Skeleton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import type { ColumnDef } from "./types";

type DesktopTableViewProps<T extends object> = {
    columns: ColumnDef<T>[];
    rows: T[];
    loading: boolean;
    pageSize: number;
    onRowClick?: (id: string | number, row: T) => void;
    customActionsMenu?: (row: T) => ReactNode;
    getRowId?: (row: T, index: number) => string | number;
    selectable: boolean;
    selectedRows: (string | number)[];
    onSelectRow?: (id: string | number, checked: boolean) => void;
    onSelectAll?: (checked: boolean, currentPageIds: (string | number)[]) => void;
    isRowDisabled?: (row: T) => boolean;
    pageRowIds: (string | number)[];
    allSelected: boolean;
    someSelected: boolean;
};

const CHECKBOX_CELL_SX = {
    width: 52,
    minWidth: 52,
    px: 1,
    overflow: "visible",
    textAlign: "center",
} as const;

export default function DesktopTableView<T extends object>({
    columns,
    rows,
    loading,
    pageSize,
    onRowClick,
    customActionsMenu,
    getRowId,
    selectable,
    selectedRows,
    onSelectRow,
    onSelectAll,
    isRowDisabled,
    pageRowIds,
    allSelected,
    someSelected,
}: DesktopTableViewProps<T>) {
    const hasCustomActions = Boolean(customActionsMenu);
    const totalColSpan =
        columns.length + (selectable ? 1 : 0) + (hasCustomActions ? 1 : 0);

    return (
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
                    "& th:not([data-checkbox='true']), & td:not([data-checkbox='true'])": {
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
                            <TableCell
                                padding="checkbox"
                                data-checkbox="true"
                                sx={CHECKBOX_CELL_SX}
                            >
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
                    {loading &&
                        Array.from({ length: Math.min(pageSize, 10) }).map((_, i) => (
                            <TableRow
                                key={`skeleton-${i}`}
                                sx={{
                                    bgcolor: i % 2 === 1 ? "action.hover" : "transparent",
                                }}
                            >
                                {selectable && (
                                    <TableCell
                                        padding="checkbox"
                                        data-checkbox="true"
                                        sx={CHECKBOX_CELL_SX}
                                    >
                                        <Skeleton
                                            variant="rounded"
                                            width={18}
                                            height={18}
                                            sx={{ mx: "auto" }}
                                        />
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
                                    <Inbox
                                        size={32}
                                        style={{ opacity: 0.35, marginBottom: 8 }}
                                    />
                                    <Typography variant="body2" fontWeight={500}>
                                        Nenhum registro encontrado
                                    </Typography>
                                </Box>
                            </TableCell>
                        </TableRow>
                    )}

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
                                            data-checkbox="true"
                                            sx={CHECKBOX_CELL_SX}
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
                                                {col.render ? col.render(row) : (rawText ?? "")}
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
    );
}