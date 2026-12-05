import { useQuery } from "@tanstack/react-query";
import api from "@/utils/axios";
import type {
  CrmMetricsResponse,
  DashboardFilters,
  ErpMetricsResponse,
  FinancialMetricsResponse,
  HomeSummaryResponse,
} from "../types/dashboardTypes";

const DASHBOARD_ENDPOINT = "/api/dashboard";

function sanitizeFilters(filters?: DashboardFilters) {
  if (!filters) return undefined;
  return {
    ...(filters.startDate ? { startDate: filters.startDate } : {}),
    ...(filters.endDate ? { endDate: filters.endDate } : {}),
    ...(filters.branchId ? { branchId: filters.branchId } : {}),
  };
}

// ==============================
// 🔹 RESUMO DIÁRIO (TELA INICIAL)
// ==============================
export function useGetHomeSummary(
  filters?: Pick<DashboardFilters, "branchId">,
) {
  const cleanParams = sanitizeFilters(filters);

  return useQuery<HomeSummaryResponse>({
    queryKey: ["dashboard", "home-summary", cleanParams],
    queryFn: async () => {
      const { data } = await api.get(`${DASHBOARD_ENDPOINT}/home-summary`, {
        params: cleanParams,
      });
      return data;
    },
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
}

// ==============================
// 🔹 PILAR FINANCEIRO
// ==============================
export function useGetFinancialMetrics(
  filters?: DashboardFilters,
  enabled = true,
) {
  const cleanParams = sanitizeFilters(filters);

  return useQuery<FinancialMetricsResponse>({
    queryKey: ["dashboard", "financial", cleanParams],
    queryFn: async () => {
      const { data } = await api.get(`${DASHBOARD_ENDPOINT}/financial`, {
        params: cleanParams,
      });
      return data;
    },
    enabled,
  });
}

// ==============================
// 🔹 PILAR ERP & ESTOQUE
// ==============================
export function useGetErpMetrics(filters?: DashboardFilters, enabled = true) {
  const cleanParams = sanitizeFilters(filters);

  return useQuery<ErpMetricsResponse>({
    queryKey: ["dashboard", "erp", cleanParams],
    queryFn: async () => {
      const { data } = await api.get(`${DASHBOARD_ENDPOINT}/erp`, {
        params: cleanParams,
      });
      return data;
    },
    enabled,
  });
}

// ==============================
// 🔹 PILAR CRM & RETENÇÃO
// ==============================
export function useGetCrmMetrics(filters?: DashboardFilters, enabled = true) {
  const cleanParams = sanitizeFilters(filters);

  return useQuery<CrmMetricsResponse>({
    queryKey: ["dashboard", "crm", cleanParams],
    queryFn: async () => {
      const { data } = await api.get(`${DASHBOARD_ENDPOINT}/crm`, {
        params: cleanParams,
      });
      return data;
    },
    enabled,
  });
}
