// src/modules/home/HomePage.tsx
import { Box, Stack, Typography } from "@mui/material";
import { useGetHomeSummary } from "@/modules/dashboard/hooks/useDashboard";
import HomeHeader from "@/modules/home/components/HomeHeader";
import {
    HomeCadastros,
    HomeMainActions,
} from "@/modules/home/components/HomeQuickLinks";
import HomeTodayCards from "@/modules/home/components/HomeTodayCards";

export default function HomePage() {
    const { data: summaryRes, isLoading } = useGetHomeSummary();
    const summary = summaryRes?.data ?? null;

    return (
        <Box id="homepage">
            <HomeHeader />

            <Stack spacing={3.5}>
                {/* Lembretes e Pendências do Dia */}
                <Box component="section">
                    <Typography
                        variant="overline"
                        fontWeight={700}
                        color="text.secondary"
                        sx={{ display: "block", mb: 1.25, letterSpacing: 0.8 }}
                    >
                        Atenção hoje
                    </Typography>
                    <HomeTodayCards summary={summary} loading={isLoading} />
                </Box>

                {/* Operação Diária */}
                <Box component="section">
                    <Typography
                        variant="overline"
                        fontWeight={700}
                        color="text.secondary"
                        sx={{ display: "block", mb: 1.25, letterSpacing: 0.8 }}
                    >
                        Operação do balcão
                    </Typography>
                    <HomeMainActions summary={summary} />
                </Box>

                {/* Catálogo e Cadastros */}
                <Box component="section">
                    <Typography
                        variant="overline"
                        fontWeight={700}
                        color="text.secondary"
                        sx={{ display: "block", mb: 1.25, letterSpacing: 0.8 }}
                    >
                        Catálogo e cadastros
                    </Typography>
                    <HomeCadastros lowStockCount={summary?.lowStockProductsCount} />
                </Box>
            </Stack>
        </Box>
    );
}