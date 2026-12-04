import type { ReactNode } from "react";

export type ColumnDef<T extends object> = {
  key: keyof T | string;
  label: string;
  width?: number | string;
  maxWidth?: number | string;
  align?: "left" | "right" | "center";
  render?: (row: T) => ReactNode;
};

export type TableComponentProps<T extends object> = {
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
