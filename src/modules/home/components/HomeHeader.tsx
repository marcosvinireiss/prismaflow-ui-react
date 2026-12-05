// src/modules/home/components/HomeHeader.tsx
import { Box, Button, Stack, Typography } from "@mui/material";
import { Calendar, Plus, UserPlus } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

function formatDisplayDate(): string {
    const formatted = new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
    }).format(new Date());

    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export default function HomeHeader() {
    const navigate = useNavigate();
    const todayLabel = useMemo(() => formatDisplayDate(), []);

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
                pb: 2.5,
                mb: 3,
                borderBottom: "1px solid",
                borderColor: "divider",
            }}
        >
            <Box>
                <Stack direction="row" alignItems="center" spacing={0.75} mb={0.5}>
                    <Calendar size={14} style={{ opacity: 0.65 }} />
                    <Typography
                        variant="caption"
                        fontWeight={600}
                        color="text.secondary"
                        sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                    >
                        {todayLabel}
                    </Typography>
                </Stack>

                <Typography
                    variant="h5"
                    fontWeight={700}
                    letterSpacing="-0.02em"
                    color="text.primary"
                >
                    Painel da Ótica
                </Typography>

                <Typography variant="body2" color="text.secondary" mt={0.25}>
                    Resumo diário e atalhos rápidos para o atendimento no balcão
                </Typography>
            </Box>

            <Stack direction="row" spacing={1.25} flexWrap="wrap">
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<UserPlus size={16} />}
                    onClick={() => navigate("/clients")}
                    sx={{ fontWeight: 600 }}
                >
                    Novo cliente
                </Button>

                <Button
                    size="small"
                    variant="contained"
                    startIcon={<Plus size={16} />}
                    onClick={() => navigate("/sales/new")}
                    sx={{ fontWeight: 600 }}
                >
                    Nova venda
                </Button>
            </Stack>
        </Box>
    );
}