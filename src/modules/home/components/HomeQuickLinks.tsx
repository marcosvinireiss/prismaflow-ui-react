// src/modules/home/components/HomeQuickLinks.tsx
import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    Chip,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
    AlertTriangle,
    BarChart3,
    Cake,
    ChevronRight,
    CreditCard,
    DollarSign,
    Glasses,
    ShoppingCart,
    Tag,
    Users,
    Wallet,
    Wrench,
} from "lucide-react";
import type { ComponentType } from "react";
import { useNavigate } from "react-router-dom";
import type { HomeSummary } from "@/modules/dashboard/types/dashboardTypes";

type QuickLink = {
    label: string;
    description: string;
    path: string;
    Icon: ComponentType<{ size?: number; strokeWidth?: number }>;
    badge?: number;
    badgeColor?: "primary" | "warning" | "error" | "info";
};

function QuickCard({ item }: { item: QuickLink }) {
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { label, description, path, Icon, badge, badgeColor = "primary" } = item;

    const showBadge = typeof badge === "number" && badge > 0;
    const badgeMainColor = theme.palette[badgeColor].main;

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 2.5,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                height: "100%",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
                "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: alpha(
                        theme.palette.primary.main,
                        isDark ? 0.06 : 0.025,
                    ),
                    "& .quick-card-arrow": {
                        opacity: 1,
                        transform: "translateX(2px)",
                    },
                },
            }}
        >
            <CardActionArea onClick={() => navigate(path)} sx={{ height: "100%" }}>
                <CardContent
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1.5,
                        p: 2,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                            minWidth: 0,
                        }}
                    >
                        <Box
                            sx={{
                                width: 38,
                                height: 38,
                                borderRadius: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor: alpha(
                                    theme.palette.primary.main,
                                    isDark ? 0.16 : 0.09,
                                ),
                                color: "primary.main",
                                flexShrink: 0,
                            }}
                        >
                            <Icon size={18} strokeWidth={2} />
                        </Box>

                        <Box sx={{ minWidth: 0 }}>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={0.75}
                            >
                                <Typography
                                    variant="subtitle2"
                                    fontWeight={600}
                                    color="text.primary"
                                    noWrap
                                >
                                    {label}
                                </Typography>

                                {showBadge && (
                                    <Chip
                                        size="small"
                                        label={badge}
                                        sx={{
                                            height: 18,
                                            fontSize: "0.7rem",
                                            fontWeight: 700,
                                            bgcolor: alpha(
                                                badgeMainColor,
                                                isDark ? 0.22 : 0.12,
                                            ),
                                            color: badgeMainColor,
                                            "& .MuiChip-label": { px: 0.75 },
                                        }}
                                    />
                                )}
                            </Stack>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                                noWrap
                                sx={{ display: "block", mt: 0.2 }}
                            >
                                {description}
                            </Typography>
                        </Box>
                    </Box>

                    <ChevronRight
                        className="quick-card-arrow"
                        size={16}
                        color={theme.palette.text.secondary}
                        style={{
                            flexShrink: 0,
                            opacity: 0.45,
                            transition: "opacity 0.2s ease, transform 0.2s ease",
                        }}
                    />
                </CardContent>
            </CardActionArea>
        </Card>
    );
}

type HomeMainActionsProps = {
    summary?: HomeSummary | null;
};

export function HomeMainActions({ summary }: HomeMainActionsProps) {
    const pendingPaymentsBadge =
        (summary?.dueTodayInstallments.count ?? 0) +
        (summary?.overdueInstallments.count ?? 0);

    const mainActions: QuickLink[] = [
        {
            label: "Nova Venda",
            description: "Registrar atendimento no balcão",
            path: "/sales/new",
            Icon: ShoppingCart,
        },
        {
            label: "Vendas",
            description: "Consultar histórico e pedidos",
            path: "/sales",
            Icon: DollarSign,
        },
        {
            label: "Pagamentos",
            description: "Parcelas do crediário e recebimentos",
            path: "/payments",
            Icon: CreditCard,
            badge: pendingPaymentsBadge,
            badgeColor:
                (summary?.overdueInstallments.count ?? 0) > 0
                    ? "error"
                    : "info",
        },
        {
            label: "Clientes",
            description: "Cadastro completo e receitas salvas",
            path: "/clients",
            Icon: Users,
        },
        {
            label: "Aniversariantes",
            description: "Clientes fazendo aniversário hoje",
            path: "/clients-birthday",
            Icon: Cake,
            badge: summary?.birthdaysToday,
            badgeColor: "primary",
        },
        {
            label: "Receitas a vencer",
            description: "Prescrições dos próximos 7 dias",
            path: "/expiring-prescriptions",
            Icon: AlertTriangle,
            badge: summary?.expiringPrescriptions7Days,
            badgeColor: "warning",
        },
        {
            label: "Despesas",
            description: "Lançamentos e custos da loja",
            path: "/expenses",
            Icon: Wallet,
        },
        {
            label: "Dashboard",
            description: "Balanço financeiro, ERP e CRM",
            path: "/dashboard",
            Icon: BarChart3,
        },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    lg: "repeat(4, 1fr)",
                },
                gap: 1.75,
            }}
        >
            {mainActions.map((item) => (
                <QuickCard key={item.path} item={item} />
            ))}
        </Box>
    );
}

type HomeCadastrosProps = {
    lowStockCount?: number;
};

export function HomeCadastros({ lowStockCount }: HomeCadastrosProps) {
    const cadastros: QuickLink[] = [
        {
            label: "Produtos",
            description: "Armações, lentes e estoque",
            path: "/products",
            Icon: Glasses,
            badge: lowStockCount,
            badgeColor: "warning",
        },
        {
            label: "Marcas",
            description: "Fabricantes e grifes cadastradas",
            path: "/brands",
            Icon: Tag,
        },
        {
            label: "Serviços",
            description: "Montagem, ajustes e serviços ópticos",
            path: "/services",
            Icon: Wrench,
        },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(3, 1fr)",
                },
                gap: 1.75,
            }}
        >
            {cadastros.map((item) => (
                <QuickCard key={item.path} item={item} />
            ))}
        </Box>
    );
}