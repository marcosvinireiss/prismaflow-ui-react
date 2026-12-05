import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { AlertTriangle, ArrowUpRight, Cake } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useGetBirthdays } from "@/modules/clients/hooks/useClient";
import { useGetExpiringPrescriptions } from "@/modules/clients/hooks/usePrescription";

const TODAY_LIMIT = 1;

function formatLocalToday(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export default function HomeTodayCards() {
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const today = useMemo(() => formatLocalToday(), []);

    const { data: birthdaysData, isLoading: loadingBirthdays } = useGetBirthdays({
        page: 1,
        limit: TODAY_LIMIT,
        date: today,
    });

    const { data: expiringData, isLoading: loadingExpiring } =
        useGetExpiringPrescriptions({
            page: 1,
            limit: TODAY_LIMIT,
            date: today,
        });

    const birthdaysCount = birthdaysData?.data?.totalElements ?? 0;
    const expiringCount = expiringData?.data?.totalElements ?? 0;

    const cards = [
        {
            label: "Aniversariantes de hoje",
            value: birthdaysCount,
            loading: loadingBirthdays,
            description:
                birthdaysCount === 1
                    ? "1 cliente fazendo aniversário hoje"
                    : "Clientes fazendo aniversário hoje",
            icon: Cake,
            accentColor: theme.palette.primary.main,
            onClick: () => navigate("/clients-birthday"),
        },
        {
            label: "Receitas a vencer (7 dias)",
            value: expiringCount,
            loading: loadingExpiring,
            description:
                expiringCount === 1
                    ? "1 receita próxima do vencimento"
                    : "Prescrições vencendo nos próximos 7 dias",
            icon: AlertTriangle,
            accentColor: theme.palette.warning.main,
            onClick: () => navigate("/expiring-prescriptions"),
        },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                },
                gap: 2,
            }}
        >
            {cards.map((card) => {
                const Icon = card.icon;
                const hasItems = !card.loading && card.value > 0;

                return (
                    <Card
                        key={card.label}
                        elevation={0}
                        sx={{
                            borderRadius: 2.5,
                            border: "1px solid",
                            borderColor: hasItems
                                ? alpha(card.accentColor, 0.4)
                                : "divider",
                            bgcolor: "background.paper",
                            transition:
                                "border-color 0.2s ease, background-color 0.2s ease",
                            "&:hover": {
                                borderColor: card.accentColor,
                                bgcolor: alpha(
                                    card.accentColor,
                                    isDark ? 0.06 : 0.025
                                ),
                            },
                        }}
                    >
                        <CardActionArea onClick={card.onClick} sx={{ height: "100%" }}>
                            <CardContent sx={{ p: 2.5 }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    mb={1.5}
                                >
                                    <Stack direction="row" alignItems="center" spacing={1.25}>
                                        <Box
                                            sx={{
                                                width: 34,
                                                height: 34,
                                                borderRadius: 1.75,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                bgcolor: alpha(
                                                    card.accentColor,
                                                    isDark ? 0.18 : 0.1
                                                ),
                                                color: card.accentColor,
                                            }}
                                        >
                                            <Icon size={18} strokeWidth={2.1} />
                                        </Box>
                                        <Typography
                                            variant="body2"
                                            fontWeight={600}
                                            color="text.secondary"
                                        >
                                            {card.label}
                                        </Typography>
                                    </Stack>

                                    <ArrowUpRight
                                        size={16}
                                        color={theme.palette.text.secondary}
                                    />
                                </Stack>

                                {card.loading ? (
                                    <Skeleton variant="text" width={56} height={42} />
                                ) : (
                                    <Typography
                                        variant="h4"
                                        fontWeight={800}
                                        letterSpacing="-0.02em"
                                        color="text.primary"
                                    >
                                        {card.value}
                                    </Typography>
                                )}

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ display: "block", mt: 0.5 }}
                                >
                                    {card.description}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                );
            })}
        </Box>
    );
}