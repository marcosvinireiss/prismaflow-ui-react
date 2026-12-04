// Caixa Atualizado & Pós-Venda: Mostra o saldo do caixa 
// atualizado na hora com a entrada da venda e o lembrete 
// automático agendado para o retorno do cliente, com botões 
// para Reiniciar simulação ou Garantir vaga fundadora.

import {
    Box,
    Button,
    Chip,
    Fade,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import {
    ArrowRight,
    BellRing,
    CheckCircle2,
    RotateCcw,
    Wallet,
} from "lucide-react";

type Step3CashAndAfterSalesProps = {
    onRestart: () => void;
    onReserveSlot: () => void;
};

export default function Step3CashAndAfterSales({
    onRestart,
    onReserveSlot,
}: Step3CashAndAfterSalesProps) {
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
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <CheckCircle2 size={20} color="#16a34a" />
                        <Typography variant="subtitle1" fontWeight={700}>
                            Venda concluída! Caixa atualizado e retorno programado
                        </Typography>
                    </Stack>

                    <Chip
                        label="Tudo registrado automaticamente"
                        size="small"
                        color="success"
                        sx={{ fontWeight: 600 }}
                    />
                </Stack>

                <Grid container spacing={2} mb={3}>
                    {/* Card Caixa */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.25,
                                height: "100%",
                                borderRadius: 2,
                                border: "1px solid",
                                borderColor: "success.200",
                                bgcolor: "success.50",
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                                <Wallet size={16} color="#16a34a" />
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    color="success.main"
                                >
                                    CAIXA DO DIA ATUALIZADO
                                </Typography>
                            </Stack>

                            <Typography
                                variant="h5"
                                fontWeight={800}
                                sx={{ fontVariantNumeric: "tabular-nums" }}
                            >
                                + R$ 190,00 na entrada hoje
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 0.75, lineHeight: 1.55 }}
                            >
                                As outras 4 parcelas de R$ 190,00 já entraram no contas a
                                receber da loja com alerta automático no vencimento.
                            </Typography>
                        </Paper>
                    </Grid>

                    {/* Card Pós-Venda */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.25,
                                height: "100%",
                                borderRadius: 2,
                                border: "1px solid",
                                borderColor: "primary.200",
                                bgcolor: "primary.50",
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                                <BellRing size={16} color="#2563eb" />
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    color="primary.main"
                                >
                                    RETORNO GARANTIDO EM 12 MESES
                                </Typography>
                            </Stack>

                            <Typography variant="subtitle1" fontWeight={700}>
                                Lembrete de receita vencida agendado
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 0.75, lineHeight: 1.55 }}
                            >
                                Quando a receita da Helena estiver perto de vencer, o
                                sistema avisa na tela inicial para você chamá-la no
                                WhatsApp e renovar os óculos.
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "stretch", sm: "center" }}
                    spacing={1.5}
                >
                    <Button
                        size="small"
                        variant="text"
                        startIcon={<RotateCcw size={15} />}
                        onClick={onRestart}
                        sx={{ color: "text.secondary", fontWeight: 600 }}
                    >
                        Reiniciar simulação
                    </Button>

                    <Button
                        variant="contained"
                        size="medium"
                        endIcon={<ArrowRight size={16} />}
                        onClick={onReserveSlot}
                        sx={{ fontWeight: 700, px: 3 }}
                    >
                        Quero isso na minha ótica
                    </Button>
                </Stack>
            </Box>
        </Fade>
    );
}