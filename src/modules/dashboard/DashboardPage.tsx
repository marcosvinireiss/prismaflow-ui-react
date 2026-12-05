// src/modules/dashboard/DashboardPage.tsx
import {
    Box,
    LinearProgress,
    Paper,
    Stack,
    Tab,
    Tabs,
    Typography,
} from "@mui/material";
import { BarChart3, DollarSign, Package, Users } from "lucide-react";
import CrmTabView from "./components/CrmTabView";
import DashboardFiltersBar from "./components/DashboardFiltersBar";
import ErpTabView from "./components/ErpTabView";
import FinancialTabView from "./components/FinancialTabView";
import {
    type DashboardTab,
    useDashboardController,
} from "./hooks/useDashboardController";

export default function DashboardPage() {
    const {
        activeTab,
        setActiveTab,
        filters,
        handleFilterChange,
        financial,
        erp,
        crm,
        loadingFinancial,
        loadingErp,
        loadingCrm,
        isFetching,
    } = useDashboardController();

    const handleTabChange = (
        _: React.SyntheticEvent,
        newValue: DashboardTab,
    ) => {
        setActiveTab(newValue);
    };

    return (
        <Box id="dashboardpage">
            {/* Cabeçalho */}
            <Box
                sx={{
                    pb: 2.5,
                    mb: 3,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                    <BarChart3 size={20} style={{ opacity: 0.8 }} />
                    <Typography
                        variant="h5"
                        fontWeight={700}
                        letterSpacing="-0.02em"
                        color="text.primary"
                    >
                        Balanço e Indicadores
                    </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                    Acompanhe a saúde financeira, movimentação de estoque e
                    relacionamento com clientes da ótica
                </Typography>
            </Box>

            {/* Barra de Filtros */}
            <DashboardFiltersBar
                filters={filters}
                onChange={handleFilterChange}
            />

            {/* Navegação por Pilares */}
            <Paper
                elevation={0}
                sx={{
                    mb: 3,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "background.paper",
                    overflow: "hidden",
                }}
            >
                <Tabs
                    value={activeTab}
                    onChange={handleTabChange}
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{
                        px: { xs: 1, sm: 2 },
                        minHeight: 48,
                        "& .MuiTab-root": {
                            minHeight: 48,
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "0.9rem",
                        },
                    }}
                >
                    <Tab
                        value="financial"
                        icon={<DollarSign size={16} />}
                        iconPosition="start"
                        label="Financeiro"
                    />
                    <Tab
                        value="erp"
                        icon={<Package size={16} />}
                        iconPosition="start"
                        label="ERP & Estoque"
                    />
                    <Tab
                        value="crm"
                        icon={<Users size={16} />}
                        iconPosition="start"
                        label="CRM & Retenção"
                    />
                </Tabs>

                {isFetching && <LinearProgress sx={{ height: 2 }} />}
            </Paper>

            {/* Conteúdo da Aba Ativa */}
            {activeTab === "financial" && (
                <FinancialTabView data={financial} loading={loadingFinancial} />
            )}

            {activeTab === "erp" && (
                <ErpTabView data={erp} loading={loadingErp} />
            )}

            {activeTab === "crm" && (
                <CrmTabView data={crm} loading={loadingCrm} />
            )}
        </Box>
    );
}