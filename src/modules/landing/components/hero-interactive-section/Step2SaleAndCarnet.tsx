// Venda & Carnê A4: Exibe o pedido montado no balcão 
// (armação + lente multifocal + montagem) e a prévia 
// fiel da folha do Carnê A4 em 5x com a marca da loja + CTA 
// Finalizar venda e lançar no caixa.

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

type Step2SaleAndCarnetProps = {
    onNextStep: () => void;
};

const SALE_ITEMS = [
    { name: "Armação Acetato Tartaruga • Ref. 408", price: "R$ 390,00" },
    { name: "Lente Multifocal Antirreflexo (Receita vinculada)", price: "R$ 560,00" },
    { name: "Montagem e ajuste técnico", price: "Incluso" },
];

const INSTALLMENTS = [
    { number: "1/5", dueDate: "Entrada (Hoje)", amount: "R$ 190,00", status: "Paga" },
    { number: "2/5", dueDate: "04/01/2027", amount: "R$ 190,00", status: "Aberta" },
    { number: "3/5", dueDate: "04/02/2027", amount: "R$ 190,00", status: "Aberta" },
];

export default function Step2SaleAndCarnet({
    onNextStep,
}: Step2SaleAndCarnetProps) {
    return (
        <Fade in timeout={350}>
            <Box>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={1.5}
                    mb={2.5}
                >
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700}>
                            Venda no balcão + Carnê próprio gerado na hora
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            A receita já fica vinculada ao pedido e o carnê A4 sai pronto
                            para imprimir com a logomarca da sua ótica.
                        </Typography>
                    </Box>

                    <Chip
                        label="Pedido #1048 • Crediário Próprio"
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ fontWeight: 600 }}
                    />
                </Stack>

                <Grid container spacing={2} mb={3}>
                    {/* Coluna 1: Itens da Venda */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.25,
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
                                <Stack direction="row" alignItems="center" spacing={0.75} mb={1.5}>
                                    <ShoppingBag size={15} />
                                    <Typography variant="caption" fontWeight={700}>
                                        ITENS DO PEDIDO
                                    </Typography>
                                </Stack>

                                <Stack spacing={1.25}>
                                    {SALE_ITEMS.map((item) => (
                                        <Stack
                                            key={item.name}
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            spacing={1}
                                        >
                                            <Typography variant="body2" color="text.secondary">
                                                {item.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight={600}
                                                sx={{
                                                    fontVariantNumeric: "tabular-nums",
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {item.price}
                                            </Typography>
                                        </Stack>
                                    ))}
                                </Stack>
                            </Box>

                            <Box pt={2}>
                                <Divider sx={{ mb: 1.5 }} />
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
                                        sx={{ fontVariantNumeric: "tabular-nums" }}
                                    >
                                        R$ 950,00
                                    </Typography>
                                </Stack>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Coluna 2: Preview do Carnê A4 */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.25,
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
                                mb={1.5}
                            >
                                <Stack direction="row" alignItems="center" spacing={0.75}>
                                    <Receipt size={15} />
                                    <Typography variant="caption" fontWeight={700}>
                                        CARNÊ PRÓPRIO (5× DE R$ 190,00)
                                    </Typography>
                                </Stack>

                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={0.5}
                                    sx={{ color: "text.secondary" }}
                                >
                                    <Printer size={13} />
                                    <Typography variant="caption" fontWeight={600}>
                                        Pronto p/ A4
                                    </Typography>
                                </Stack>
                            </Stack>

                            <Stack spacing={1}>
                                {INSTALLMENTS.map((inst) => (
                                    <Box
                                        key={inst.number}
                                        sx={{
                                            px: 1.5,
                                            py: 1,
                                            borderRadius: 1.5,
                                            border: "1px dashed",
                                            borderColor: "divider",
                                            bgcolor: "background.paper",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: 1,
                                            fontVariantNumeric: "tabular-nums",
                                        }}
                                    >
                                        <Stack direction="row" alignItems="center" spacing={1.25}>
                                            <Typography variant="caption" fontWeight={700}>
                                                Parcela {inst.number}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {inst.dueDate}
                                            </Typography>
                                        </Stack>

                                        <Stack direction="row" alignItems="center" spacing={1}>
                                            <Typography variant="caption" fontWeight={700}>
                                                {inst.amount}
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
                                                    height: 20,
                                                    fontSize: "0.68rem",
                                                    fontWeight: 600,
                                                }}
                                            />
                                        </Stack>
                                    </Box>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>

                <Stack direction="row" justifyContent="flex-end">
                    <Button
                        variant="contained"
                        size="medium"
                        endIcon={<ArrowRight size={16} />}
                        onClick={onNextStep}
                        sx={{ fontWeight: 700, px: 3 }}
                    >
                        Finalizar venda e lançar no caixa
                    </Button>
                </Stack>
            </Box>
        </Fade>
    );
}