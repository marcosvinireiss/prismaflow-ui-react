import type { ApiResponse } from "@/utils/apiResponse";

// ==============================
// 🔹 FILTROS COMUNS
// ==============================
export type DashboardFilters = {
  startDate?: string;
  endDate?: string;
  branchId?: string;
};

// ==============================
// 🔹 RESUMO DIÁRIO (HOME)
// ==============================
export type HomeSummary = {
  date: string;
  dueTodayInstallments: {
    count: number;
    totalAmount: number;
  };
  overdueInstallments: {
    count: number;
    totalAmount: number;
  };
  expiringPrescriptions7Days: number;
  birthdaysToday: number;
  lowStockProductsCount: number;
};

// ==============================
// 🔹 MÉTRICAS FINANCEIRAS
// ==============================
export type FinancialOverdueInstallment = {
  id: number;
  sequence: number;
  dueDate: string | null;
  daysOverdue: number;
  amount: number;
  remainingAmount: number;
  client: {
    id: number;
    name: string;
    phone: string | null;
  };
};

export type FinancialPaymentMethodItem = {
  method: "PIX" | "MONEY" | "DEBIT" | "CREDIT" | "INSTALLMENT" | string;
  count: number;
  total: number;
};

export type FinancialMetrics = {
  billedRevenue: number;
  receivedRevenue: number;
  grossCostOfGoods: number;
  grossProfit: number;
  grossMarginPercent: number;
  paidExpenses: number;
  scheduledExpenses: number;
  netProfit: number;
  receivables: {
    overdueAmount: number;
    overdueCount: number;
    upcomingAmount: number;
    upcomingCount: number;
    defaultRatePercent: number;
  };
  byPaymentMethod: FinancialPaymentMethodItem[];
  overdueInstallments: FinancialOverdueInstallment[];
};

// ==============================
// 🔹 MÉTRICAS DE ERP & ESTOQUE
// ==============================
export type ErpCategoryRevenue = {
  category: "FRAME" | "LENS" | "ACCESSORY" | "SERVICE";
  itemsCount: number;
  total: number;
};

export type ErpTopProduct = {
  productId: number;
  name: string;
  brandName: string | null;
  category: string;
  quantitySold: number;
  revenue: number;
};

export type ErpLowStockProduct = {
  id: number;
  name: string;
  brandName: string | null;
  stockQuantity: number;
  minimumStock: number;
};

export type ErpMetrics = {
  salesCount: number;
  averageTicket: number;
  totalDiscount: number;
  discountRatePercent: number;
  revenueByCategory: ErpCategoryRevenue[];
  frameMaterials: Array<{
    material: string;
    count: number;
  }>;
  topProducts: ErpTopProduct[];
  inventory: {
    totalStockValue: number;
    lowStockCount: number;
    lowStockProducts: ErpLowStockProduct[];
  };
};

// ==============================
// 🔹 MÉTRICAS DE CRM & RETENÇÃO
// ==============================
export type CrmTopClient = {
  clientId: number;
  name: string;
  phone: string | null;
  purchasesCount: number;
  totalSpent: number;
  lastPurchaseDate: string | null;
};

export type CrmMetrics = {
  totalActiveClients: number;
  newClientsInPeriod: number;
  recurringClientsInPeriod: number;
  recurrenceRatePercent: number;
  expiringPrescriptionsNext30Days: number;
  birthdaysThisMonth: number;
  topClients: CrmTopClient[];
};

// ==============================
// 🔹 API RESPONSES
// ==============================
export type HomeSummaryResponse = ApiResponse<HomeSummary>;
export type FinancialMetricsResponse = ApiResponse<FinancialMetrics>;
export type ErpMetricsResponse = ApiResponse<ErpMetrics>;
export type CrmMetricsResponse = ApiResponse<CrmMetrics>;
