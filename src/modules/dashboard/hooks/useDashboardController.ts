import { useCallback, useState } from "react";
import type { DashboardFilters } from "../types/dashboardTypes";
import {
  useGetCrmMetrics,
  useGetErpMetrics,
  useGetFinancialMetrics,
} from "./useDashboard";

export type DashboardTab = "financial" | "erp" | "crm";

export function formatLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getCurrentMonthRange() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return {
    startDate: formatLocalIsoDate(start),
    endDate: formatLocalIsoDate(end),
  };
}

export function useDashboardController() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("financial");
  const [filters, setFilters] = useState<DashboardFilters>({
    ...getCurrentMonthRange(),
    branchId: undefined,
  });

  const handleFilterChange = useCallback(
    (newFilters: Partial<DashboardFilters>) => {
      setFilters((prev) => ({ ...prev, ...newFilters }));
    },
    [],
  );

  const {
    data: financialRes,
    isLoading: loadingFinancial,
    isFetching: fetchingFinancial,
  } = useGetFinancialMetrics(filters, activeTab === "financial");

  const {
    data: erpRes,
    isLoading: loadingErp,
    isFetching: fetchingErp,
  } = useGetErpMetrics(filters, activeTab === "erp");

  const {
    data: crmRes,
    isLoading: loadingCrm,
    isFetching: fetchingCrm,
  } = useGetCrmMetrics(filters, activeTab === "crm");

  return {
    activeTab,
    setActiveTab,
    filters,
    handleFilterChange,

    financial: financialRes?.data ?? null,
    erp: erpRes?.data ?? null,
    crm: crmRes?.data ?? null,

    loadingFinancial,
    loadingErp,
    loadingCrm,

    isFetching: fetchingFinancial || fetchingErp || fetchingCrm,
  };
}
