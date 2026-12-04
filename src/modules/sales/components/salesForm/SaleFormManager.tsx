import { Box, Alert, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSaleFormContext } from "@/modules/sales/context/useSaleFormContext";

import SaleFormHeader from "./SaleFormHeader";
import SaleSummary from "./SaleSummary";
import ClientStep from "./steps/ClientStep";
import ProductsStep from "./steps/productsStep/ProductsStep";
import ProtocolStep from "./steps/ProtocolStep";

export default function SaleFormManager() {
    const navigate = useNavigate();
    const { methods, handleSubmitSale } = useSaleFormContext();
    const {
        handleSubmit,
        formState: { errors, isSubmitting },
    } = methods;

    return (
        <Box sx={{ maxWidth: 1200, mx: "auto" }}>
            <SaleFormHeader onBack={() => navigate("/sales")} />

            {errors.root && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {errors.root.message as string}
                </Alert>
            )}

            <form onSubmit={handleSubmit(handleSubmitSale)}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", lg: "row" },
                        gap: 3,
                        alignItems: "flex-start",
                    }}
                >
                    {/* Coluna Esquerda: Fluxo de preenchimento em 3 etapas */}
                    <Box sx={{ flex: 2, width: "100%", minWidth: 0 }}>
                        <Stack spacing={2.5}>
                            <StepCard step={1} title="Cliente e Receita">
                                <ClientStep />
                            </StepCard>

                            <StepCard step={2} title="Produtos e Serviços">
                                <ProductsStep isLoading={isSubmitting} />
                            </StepCard>

                            <StepCard step={3} title="Protocolo (opcional)">
                                <ProtocolStep />
                            </StepCard>
                        </Stack>
                    </Box>

                    {/* Coluna Direita: Resumo + Ações (Sticky) */}
                    <Box
                        sx={{
                            flex: 1,
                            width: "100%",
                            minWidth: { lg: 340 },
                            position: { lg: "sticky" },
                            top: { lg: 24 },
                            alignSelf: "flex-start",
                        }}
                    >
                        <SaleSummary />
                    </Box>
                </Box>
            </form>
        </Box>
    );
}

// ==========================
// 🔹 Wrapper Padrão dos Passos
// ==========================
function StepCard({
    step,
    title,
    children,
}: {
    step: number;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <Box
            sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 2,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Stack direction="row" alignItems="center" spacing={1.5} mb={2.5}>
                <Box
                    sx={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        flexShrink: 0,
                    }}
                >
                    {step}
                </Box>
                <Typography variant="subtitle1" fontWeight={600}>
                    {title}
                </Typography>
            </Stack>

            {children}
        </Box>
    );
}