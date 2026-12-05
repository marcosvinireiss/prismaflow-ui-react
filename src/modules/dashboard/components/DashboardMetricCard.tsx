import {
    Box,
    Card,
    CardContent,
    Chip,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import type { ComponentType } from "react";

export type MetricAccent = "primary" | "success" | "warning" | "error" | "info";

export type DashboardMetricCardProps = {
    label: string;
    value: string;
    description: string;
    icon: ComponentType<{ size?: number; strokeWidth?: number }>;
    accent?: MetricAccent;
    badge?: string;
    loading?: boolean;
};

export function formatCurrencyBRL(value: number): string {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

export default function DashboardMetricCard({
    label,
    value,
    description,
    icon: Icon,
    accent = "primary",
    badge,
    loading = false,
}: DashboardMetricCardProps) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const mainColor = theme.palette[accent].main;

    return (
        <Card
            elevation={0}
            sx={{
                height: "100%",
                borderRadius: 2.5,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                transition: "border-color 0.2s ease",
                "&:hover": {
                    borderColor: alpha(mainColor, 0.5),
                },
            }}
        >
            <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={1}
                    mb={1.5}
                >
                    <Typography
                        variant="body2"
                        fontWeight={600}
                        color="text.secondary"
                        noWrap
                    >
                        {label}
                    </Typography>

                    <Box
                        sx={{
                            width: 34,
                            height: 34,
                            borderRadius: 1.75,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: alpha(mainColor, isDark ? 0.18 : 0.1),
                            color: mainColor,
                            flexShrink: 0,
                        }}
                    >
                        <Icon size={18} strokeWidth={2.1} />
                    </Box>
                </Stack>

                {loading ? (
                    <Skeleton variant="text" width={130} height={38} />
                ) : (
                    <Stack
                        direction="row"
                        alignItems="baseline"
                        spacing={1}
                        flexWrap="wrap"
                    >
                        <Typography
                            variant="h5"
                            fontWeight={800}
                            letterSpacing="-0.02em"
                            color="text.primary"
                        >
                            {value}
                        </Typography>

                        {badge && (
                            <Chip
                                size="small"
                                label={badge}
                                sx={{
                                    height: 20,
                                    fontSize: "0.7rem",
                                    fontWeight: 700,
                                    bgcolor: alpha(mainColor, isDark ? 0.2 : 0.1),
                                    color: mainColor,
                                }}
                            />
                        )}
                    </Stack>
                )}

                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 0.75 }}
                >
                    {description}
                </Typography>
            </CardContent>
        </Card>
    );
}