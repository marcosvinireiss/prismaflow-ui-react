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
import AnimatedNumber from "./AnimatedNumber";

type Step3CashAndAfterSalesProps = {
    onRestart: () => void;
    onReserveSlot: () => void;
};

export default function Step3CashAndAfterSales({
    onRestart,
    onReserveSlot,
}: Step3CashAndAfterSalesProps) {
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
                    alignItems="center"
                    spacing={1}
                >
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <CheckCircle2
                            size={19}
                            color="#16a34a"
                            style={{ flexShrink: 0 }}
                        />
                        <Typography
                            variant="subtitle1"
                            fontWeight={700}
                            sx={{ fontSize: { xs: "0.9rem", sm: "1.05rem" }, lineHeight: 1.25 }}
                        >
                            Venda concluída! Tudo atualizado
                        </Typography>
                    </Stack>

                    <Chip
                        label="Automático"
                        size="small"
                        color="success"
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
                    {/* Card Caixa */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Fade in timeout={550} style={{ transitionDelay: "220ms" }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 1.4, sm: 2.25 },
                                    height: "100%",
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "success.200",
                                    bgcolor: "success.50",
                                }}
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={0.75}
                                    mb={{ xs: 0.5, sm: 1 }}
                                >
                                    <Wallet size={15} color="#16a34a" />
                                    <Typography
                                        variant="caption"
                                        fontWeight={700}
                                        color="success.main"
                                        sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                    >
                                        CAIXA DO DIA ATUALIZADO
                                    </Typography>
                                </Stack>

                                <Typography
                                    variant="h5"
                                    fontWeight={800}
                                    sx={{
                                        fontVariantNumeric: "tabular-nums",
                                        fontSize: { xs: "1.02rem", sm: "1.35rem" },
                                    }}
                                >
                                    +{" "}
                                    <AnimatedNumber
                                        value={190}
                                        prefix="R$ "
                                        decimals={2}
                                        duration={1200}
                                    />{" "}
                                    na entrada hoje
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        mt: { xs: 0.5, sm: 0.75 },
                                        lineHeight: 1.45,
                                        fontSize: { xs: "0.75rem", sm: "0.875rem" },
                                    }}
                                >
                                    As outras 4 parcelas já entraram no contas a receber com
                                    aviso automático no vencimento.
                                </Typography>
                            </Paper>
                        </Fade>
                    </Grid>

                    {/* Card Pós-Venda */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Fade in timeout={550} style={{ transitionDelay: "460ms" }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 1.4, sm: 2.25 },
                                    height: "100%",
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "primary.200",
                                    bgcolor: "primary.50",
                                }}
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={0.75}
                                    mb={{ xs: 0.5, sm: 1 }}
                                >
                                    <BellRing size={15} color="#2563eb" />
                                    <Typography
                                        variant="caption"
                                        fontWeight={700}
                                        color="primary.main"
                                        sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                    >
                                        RETORNO EM 12 MESES
                                    </Typography>
                                </Stack>

                                <Typography
                                    variant="subtitle1"
                                    fontWeight={700}
                                    sx={{ fontSize: { xs: "0.92rem", sm: "1.05rem" } }}
                                >
                                    Lembrete de receita vencida agendado
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        mt: { xs: 0.5, sm: 0.75 },
                                        lineHeight: 1.45,
                                        fontSize: { xs: "0.75rem", sm: "0.875rem" },
                                    }}
                                >
                                    Quando a receita vencer, o sistema avisa na tela inicial
                                    para você chamar a Helena no WhatsApp.
                                </Typography>
                            </Paper>
                        </Fade>
                    </Grid>
                </Grid>
            </Box>

            {/* Grupo 3: Barra de Ação Ancorada no Bottom */}
            <Fade in timeout={550} style={{ transitionDelay: "700ms" }}>
                <Stack
                    direction={{ xs: "column-reverse", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "stretch", sm: "center" }}
                    spacing={{ xs: 0.85, sm: 2 }}
                    sx={{
                        p: { xs: 1.35, sm: 1.75 },
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        bgcolor: "background.default",
                        flexShrink: 0,
                    }}
                >
                    <Button
                        size="small"
                        variant="text"
                        startIcon={<RotateCcw size={14} />}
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
                        sx={{
                            fontWeight: 700,
                            px: 3,
                            py: { xs: 0.95, sm: 0.9 },
                            flexShrink: 0,
                        }}
                    >
                        Quero isso na minha ótica
                    </Button>
                </Stack>
            </Fade>
        </Box>
    );
}