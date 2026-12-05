import { Box, Stack, Typography } from "@mui/material";
import HomeHeader from "@/modules/home/components/HomeHeader";
import {
    HomeCadastros,
    HomeMainActions,
} from "@/modules/home/components/HomeQuickLinks";
import TodayCards from "@/modules/home/components/HomeTodayCards";

export default function HomePage() {
    return (
        <Box id="homepage">
            <HomeHeader />

            <Stack spacing={3.5}>
                {/* Lembretes do Dia */}
                <Box component="section">
                    <Typography
                        variant="overline"
                        fontWeight={700}
                        color="text.secondary"
                        sx={{ display: "block", mb: 1.25, letterSpacing: 0.8 }}
                    >
                        Atenção hoje
                    </Typography>
                    <TodayCards />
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
                    <HomeMainActions />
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
                    <HomeCadastros />
                </Box>
            </Stack>
        </Box>
    );
}