import {
    Box,
    Button,
    Chip,
    Divider,
    Fade,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { ArrowRight, Printer, Receipt, ShoppingBag } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

type Step2SaleAndCarnetProps = {
    onNextStep: () => void;
};

const SALE_ITEMS = [
    { name: "Armação Acetato • Ref. 408", numericPrice: 390 },
    { name: "Lente Multifocal Antirreflexo", numericPrice: 560 },
];

const INSTALLMENTS = [
    { number: "1/5", dueDate: "Entrada (Hoje)", numericAmount: 190, status: "Paga" },
    { number: "2/5", dueDate: "04/01/2027", numericAmount: 190, status: "Aberta" },
    { number: "3/5", dueDate: "04/02/2027", numericAmount: 190, status: "Aberta" },
];

export default function Step2SaleAndCarnet({
    onNextStep,
}: Step2SaleAndCarnetProps) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flexGrow: 1,
                gap: { xs: 1.25, md: 2 },
            }}
        >
            {/* Grupo 1: Cabeçalho */}
            <Fade in timeout={550}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    spacing={1}
                >
                    <Box>
                        <Typography
                            variant="subtitle1"
                            fontWeight={700}
                            sx={{ fontSize: { xs: "0.9rem", sm: "1.05rem" }, lineHeight: 1.25 }}
                        >
                            Venda no balcão + Carnê próprio
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: { xs: "0.74rem", sm: "0.875rem" }, lineHeight: 1.35 }}
                        >
                            Receita vinculada ao pedido e carnê A4 pronto para imprimir.
                        </Typography>
                    </Box>

                    <Chip
                        label="#1048 • Crediário"
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ fontWeight: 600, flexShrink: 0 }}
                    />
                </Stack>
            </Fade>

            {/* Grupo 2: Conteúdo Principal Centralizado no Desktop */}
            <Box
                sx={{
                    flexGrow: 1,
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <Grid container spacing={{ xs: 1.1, sm: 2 }} sx={{ width: "100%" }}>
                    {/* Coluna 1: Itens da Venda */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Fade in timeout={550} style={{ transitionDelay: "220ms" }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 1.35, sm: 2.25 },
                                    height: "100%",
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.default",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                }}
                            >
                                <Box>
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={0.75}
                                        mb={{ xs: 0.75, sm: 1.5 }}
                                    >
                                        <ShoppingBag size={14} />
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                            sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                        >
                                            ITENS DO PEDIDO
                                        </Typography>
                                    </Stack>

                                    <Stack spacing={{ xs: 0.65, sm: 1.25 }}>
                                        {SALE_ITEMS.map((item) => (
                                            <Stack
                                                key={item.name}
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                spacing={1}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{
                                                        fontSize: { xs: "0.75rem", sm: "0.875rem" },
                                                        lineHeight: 1.3,
                                                    }}
                                                >
                                                    {item.name}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={600}
                                                    sx={{
                                                        fontVariantNumeric: "tabular-nums",
                                                        flexShrink: 0,
                                                        fontSize: { xs: "0.76rem", sm: "0.875rem" },
                                                    }}
                                                >
                                                    <AnimatedNumber
                                                        value={item.numericPrice}
                                                        prefix="R$ "
                                                        decimals={2}
                                                        duration={1100}
                                                    />
                                                </Typography>
                                            </Stack>
                                        ))}
                                    </Stack>
                                </Box>

                                <Box pt={{ xs: 1, sm: 2 }}>
                                    <Divider sx={{ mb: { xs: 0.75, sm: 1.5 } }} />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="subtitle2" fontWeight={700}>
                                            Total da venda
                                        </Typography>
                                        <Typography
                                            variant="h6"
                                            fontWeight={800}
                                            color="primary.main"
                                            sx={{
                                                fontVariantNumeric: "tabular-nums",
                                                fontSize: { xs: "1rem", sm: "1.25rem" },
                                            }}
                                        >
                                            <AnimatedNumber
                                                value={950}
                                                prefix="R$ "
                                                decimals={2}
                                                duration={1350}
                                            />
                                        </Typography>
                                    </Stack>
                                </Box>
                            </Paper>
                        </Fade>
                    </Grid>

                    {/* Coluna 2: Preview do Carnê A4 */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Fade in timeout={550} style={{ transitionDelay: "460ms" }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 1.35, sm: 2.25 },
                                    height: "100%",
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.default",
                                }}
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    mb={{ xs: 0.75, sm: 1.5 }}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.75}>
                                        <Receipt size={14} />
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                            sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                        >
                                            CARNÊ (5× DE{" "}
                                            <AnimatedNumber
                                                value={190}
                                                prefix="R$ "
                                                decimals={2}
                                                duration={1150}
                                            />
                                            )
                                        </Typography>
                                    </Stack>

                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={0.5}
                                        sx={{ color: "text.secondary" }}
                                    >
                                        <Printer size={13} />
                                        <Typography
                                            variant="caption"
                                            fontWeight={600}
                                            sx={{ fontSize: { xs: "0.66rem", sm: "0.75rem" } }}
                                        >
                                            Pronto p/ A4
                                        </Typography>
                                    </Stack>
                                </Stack>

                                <Stack spacing={{ xs: 0.55, sm: 1 }}>
                                    {INSTALLMENTS.map((inst) => (
                                        <Box
                                            key={inst.number}
                                            sx={{
                                                px: { xs: 1.1, sm: 1.5 },
                                                py: { xs: 0.55, sm: 1 },
                                                borderRadius: 1.5,
                                                border: "1px dashed",
                                                borderColor: "divider",
                                                bgcolor: "background.paper",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                gap: 0.75,
                                                fontVariantNumeric: "tabular-nums",
                                            }}
                                        >
                                            <Stack direction="row" alignItems="center" spacing={0.85}>
                                                <Typography
                                                    variant="caption"
                                                    fontWeight={700}
                                                    sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                                >
                                                    {inst.number}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                    sx={{ fontSize: { xs: "0.66rem", sm: "0.75rem" } }}
                                                >
                                                    {inst.dueDate}
                                                </Typography>
                                            </Stack>

                                            <Stack direction="row" alignItems="center" spacing={0.65}>
                                                <Typography
                                                    variant="caption"
                                                    fontWeight={700}
                                                    sx={{ fontSize: { xs: "0.7rem", sm: "0.75rem" } }}
                                                >
                                                    <AnimatedNumber
                                                        value={inst.numericAmount}
                                                        prefix="R$ "
                                                        decimals={2}
                                                        duration={1150}
                                                    />
                                                </Typography>
                                                <Chip
                                                    label={inst.status}
                                                    size="small"
                                                    color={
                                                        inst.status === "Paga" ? "success" : "default"
                                                    }
                                                    variant={
                                                        inst.status === "Paga" ? "filled" : "outlined"
                                                    }
                                                    sx={{
                                                        height: 18,
                                                        fontSize: "0.62rem",
                                                        fontWeight: 600,
                                                    }}
                                                />
                                            </Stack>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </Fade>
                    </Grid>
                </Grid>
            </Box>

            {/* Grupo 3: Barra de Ação Ancorada no Bottom */}
            <Fade in timeout={550} style={{ transitionDelay: "700ms" }}>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    alignItems={{ xs: "stretch", sm: "center" }}
                    justifyContent="space-between"
                    spacing={{ xs: 1, sm: 2 }}
                    sx={{
                        p: { xs: 1.35, sm: 1.75 },
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        bgcolor: "background.default",
                        flexShrink: 0,
                    }}
                >
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            fontSize: { xs: "0.76rem", sm: "0.875rem" },
                            display: { xs: "none", sm: "block" },
                        }}
                    >
                        Parcelamento gerado. Conclua para atualizar o caixa e agendar o pós-venda:
                    </Typography>

                    <Button
                        variant="contained"
                        size="medium"
                        endIcon={<ArrowRight size={16} />}
                        onClick={onNextStep}
                        sx={{
                            fontWeight: 700,
                            px: 3,
                            py: { xs: 0.95, sm: 0.9 },
                            ml: { sm: "auto" },
                            flexShrink: 0,
                        }}
                    >
                        Finalizar venda e lançar no caixa
                    </Button>
                </Stack>
            </Fade>
        </Box>
    );
}