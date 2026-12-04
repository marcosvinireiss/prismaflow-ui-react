import {
    Box,
    Card,
    CardContent,
    Checkbox,
    Divider,
    Skeleton,
    Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import type { ColumnDef } from "./types";

type MobileCardListProps<T extends object> = {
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
    isRowDisabled?: (row: T) => boolean;
};

export default function MobileCardList<T extends object>({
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
    isRowDisabled,
}: MobileCardListProps<T>) {
    return (
        <Box
            sx={{
                display: { xs: "flex", sm: "none" },
                flexDirection: "column",
                gap: 1.25,
            }}
        >
            {loading &&
                Array.from({ length: Math.min(pageSize, 5) }).map((_, i) => (
                    <Card
                        key={`skeleton-card-${i}`}
                        variant="outlined"
                        sx={{ borderRadius: 2 }}
                    >
                        <CardContent>
                            {columns.map((col) => (
                                <Skeleton key={String(col.key)} variant="text" width="75%" />
                            ))}
                        </CardContent>
                    </Card>
                ))}

            {!loading && rows.length === 0 && (
                <Card variant="outlined" sx={{ borderRadius: 2 }}>
                    <CardContent
                        sx={{ textAlign: "center", py: 4, color: "text.secondary" }}
                    >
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
    );
}