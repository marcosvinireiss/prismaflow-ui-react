import { Paper, TablePagination } from "@mui/material";
import DesktopTableView from "./DesktopTableView";
import MobileCardList from "./MobileCardList";
import type { TableComponentProps } from "./types";

export type { ColumnDef, TableComponentProps } from "./types";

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
            <DesktopTableView
                columns={columns}
                rows={rows}
                loading={loading}
                pageSize={pageSize}
                onRowClick={onRowClick}
                customActionsMenu={customActionsMenu}
                getRowId={getRowId}
                selectable={selectable}
                selectedRows={selectedRows}
                onSelectRow={onSelectRow}
                onSelectAll={onSelectAll}
                isRowDisabled={isRowDisabled}
                pageRowIds={pageRowIds}
                allSelected={allSelected}
                someSelected={someSelected}
            />

            <MobileCardList
                columns={columns}
                rows={rows}
                loading={loading}
                pageSize={pageSize}
                onRowClick={onRowClick}
                customActionsMenu={customActionsMenu}
                getRowId={getRowId}
                selectable={selectable}
                selectedRows={selectedRows}
                onSelectRow={onSelectRow}
                isRowDisabled={isRowDisabled}
            />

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