import {
    Box,
    Card,
    CardActionArea,
    CardContent,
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

type QuickLink = {
    label: string;
    description: string;
    path: string;
    Icon: ComponentType<{ size?: number; strokeWidth?: number }>;
};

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
    },
    {
        label: "Receitas a vencer",
        description: "Prescrições dos próximos 7 dias",
        path: "/expiring-prescriptions",
        Icon: AlertTriangle,
    },
    {
        label: "Despesas",
        description: "Lançamentos e custos da loja",
        path: "/expenses",
        Icon: Wallet,
    },
    {
        label: "Dashboard",
        description: "Indicadores financeiros e faturamento",
        path: "/dashboard",
        Icon: BarChart3,
    },
];

const cadastros: QuickLink[] = [
    {
        label: "Produtos",
        description: "Armações, lentes e estoque",
        path: "/products",
        Icon: Glasses,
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

function QuickCard({ item }: { item: QuickLink }) {
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { label, description, path, Icon } = item;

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
                    bgcolor: alpha(theme.palette.primary.main, isDark ? 0.06 : 0.025),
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
                                    isDark ? 0.16 : 0.09
                                ),
                                color: "primary.main",
                                flexShrink: 0,
                            }}
                        >
                            <Icon size={18} strokeWidth={2} />
                        </Box>

                        <Box sx={{ minWidth: 0 }}>
                            <Typography
                                variant="subtitle2"
                                fontWeight={600}
                                color="text.primary"
                                noWrap
                            >
                                {label}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                noWrap
                                sx={{ display: "block" }}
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

export function HomeMainActions() {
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

export function HomeCadastros() {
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