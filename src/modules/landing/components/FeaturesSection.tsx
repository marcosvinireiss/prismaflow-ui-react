import {
    Box,
    Container,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import {
    Eye,
    ShoppingBag,
    Receipt,
    Users,
    TrendingUp,
    Building2,
} from "lucide-react";

const FEATURES = [
    {
        icon: Eye,
        title: "Receituário Óptico Inteligente",
        description:
            "Matriz clínica OD × OE sem abas escondidas, cálculo automático de perto pela adição e histórico completo por cliente.",
    },
    {
        icon: ShoppingBag,
        title: "Vendas Ágeis no Balcão",
        description:
            "Registre armações, lentes e serviços em segundos com múltiplas formas de pagamento e visão clara de cada pedido.",
    },
    {
        icon: Receipt,
        title: "Crediário Próprio e Carnê A4",
        description:
            "Gere carnês personalizados com a logo da sua ótica prontos para imprimir e acompanhe parcelas vencidas sem esforço.",
    },
    {
        icon: Users,
        title: "Clientes & Pós-Venda Ativo",
        description:
            "Alertas automáticos de aniversariantes e receitas próximas do vencimento para trazer seus clientes de volta à loja.",
    },
    {
        icon: TrendingUp,
        title: "Despesas e Balanço Financeiro",
        description:
            "Controle entradas, saídas e o lucro real da sua operação sem depender de planilhas paralelas ou fechamentos confusos.",
    },
    {
        icon: Building2,
        title: "Multifilial e 100% em Nuvem",
        description:
            "Acesse de qualquer computador ou tablet com controle de permissões por cargo e gestão integrada entre suas lojas.",
    },
];

export default function FeaturesSection() {
    return (
        <Box
            id="funcionalidades"
            component="section"
            sx={{ py: { xs: 8, md: 11 } }}
        >
            <Container maxWidth="lg">
                <Stack spacing={1.5} textAlign="center" maxWidth={680} mx="auto" mb={6}>
                    <Typography
                        variant="caption"
                        fontWeight={700}
                        color="primary.main"
                        sx={{ textTransform: "uppercase", letterSpacing: 1 }}
                    >
                        Tudo em um só lugar
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "1.65rem", md: "2.15rem" },
                            fontWeight: 700,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Os pilares essenciais para gerenciar sua ótica com fluidez
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Cada tela foi desenhada para eliminar cliques desnecessários e dar
                        visibilidade total sobre vendas, receitas e caixa.
                    </Typography>
                </Stack>

                <Grid container spacing={2.5}>
                    {FEATURES.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <Grid key={feature.title} size={{ xs: 12, sm: 6, md: 4 }}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 3,
                                        height: "100%",
                                        borderRadius: 2.5,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        bgcolor: "background.paper",
                                        transition: "border-color 0.2s ease, transform 0.2s ease",
                                        "&:hover": {
                                            borderColor: "primary.main",
                                            transform: "translateY(-2px)",
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 2,
                                            bgcolor: "primary.50",
                                            color: "primary.main",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            mb: 2,
                                        }}
                                    >
                                        <Icon size={20} strokeWidth={2} />
                                    </Box>

                                    <Typography variant="subtitle1" fontWeight={700} mb={1}>
                                        {feature.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        lineHeight={1.65}
                                    >
                                        {feature.description}
                                    </Typography>
                                </Paper>
                            </Grid>
                        );
                    })}
                </Grid>
            </Container>
        </Box>
    );
}