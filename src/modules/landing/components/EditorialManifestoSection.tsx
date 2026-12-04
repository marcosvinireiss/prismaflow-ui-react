import {
    Box,
    Container,
    Divider,
    Grid,
    Stack,
    Typography,
} from "@mui/material";
import { Check, X } from "lucide-react";

const OLD_ROUTINE = [
    "Ficha de receita escrita à mão que some na gaveta ou borra com o tempo",
    "Caderno separado para anotar quem pagou ou atrasou parcela do crediário",
    "Sistemas caros cheios de telas complicadas que travam o atendimento no balcão",
    "Esquecer de avisar o cliente quando a receita vence e perder a venda da troca",
];

const PRISMAFLOW_ROUTINE = [
    "Receita organizada por cliente com graus de longe e perto prontos em segundos",
    "Carnê próprio impresso na hora e aviso automático de parcelas vencendo hoje",
    "Tela limpa que qualquer pessoa da equipe aprende a mexer no primeiro dia",
    "Lista pronta de receitas vencidas e aniversariantes para chamar no WhatsApp",
];

export default function EditorialManifestoSection() {
    return (
        <Box
            id="manifesto"
            component="section"
            sx={{
                py: { xs: 6, sm: 8, md: 11 },
                borderTop: "1px solid",
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-start">
                    {/* Coluna Esquerda: Tese Editorial */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Stack spacing={2}>
                            <Typography
                                variant="caption"
                                fontWeight={700}
                                color="primary.main"
                                sx={{ textTransform: "uppercase", letterSpacing: 1 }}
                            >
                                Por que o PrismaFlow existe
                            </Typography>

                            <Typography
                                variant="h2"
                                sx={{
                                    fontSize: { xs: "1.65rem", sm: "2rem", md: "2.25rem" },
                                    fontWeight: 800,
                                    lineHeight: 1.18,
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                Quem trabalha no balcão não tem tempo para sistema complicado.
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ fontSize: { xs: "0.95rem", md: "1rem" }, lineHeight: 1.7 }}
                            >
                                A maioria dos programas para ótica foi feita para grandes
                                redes e cobra caro por dezenas de telas que só atrapalham uma
                                loja enxuta.
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ fontSize: { xs: "0.95rem", md: "1rem" }, lineHeight: 1.7 }}
                            >
                                O PrismaFlow nasceu dentro da rotina real de uma pequena ótica
                                de família para resolver o que importa de verdade: atender
                                rápido, não perder receita, controlar o crediário e saber
                                quanto sobrou no caixa.
                            </Typography>
                        </Stack>
                    </Grid>

                    {/* Coluna Direita: Contraste Direto */}
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Box
                            sx={{
                                borderRadius: 2.5,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.default",
                                overflow: "hidden",
                            }}
                        >
                            {/* Bloco Antes */}
                            <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    color="text.secondary"
                                    sx={{
                                        display: "block",
                                        textTransform: "uppercase",
                                        letterSpacing: 0.6,
                                        mb: 2,
                                    }}
                                >
                                    Como a maioria das óticas ainda sofre hoje
                                </Typography>

                                <Stack spacing={1.75}>
                                    {OLD_ROUTINE.map((item) => (
                                        <Stack
                                            key={item}
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="flex-start"
                                        >
                                            <Box
                                                sx={{
                                                    mt: 0.2,
                                                    width: 20,
                                                    height: 20,
                                                    borderRadius: "50%",
                                                    bgcolor: "error.50",
                                                    color: "error.main",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    flexShrink: 0,
                                                }}
                                            >
                                                <X size={12} strokeWidth={2.5} />
                                            </Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                lineHeight={1.6}
                                            >
                                                {item}
                                            </Typography>
                                        </Stack>
                                    ))}
                                </Stack>
                            </Box>

                            <Divider />

                            {/* Bloco Com PrismaFlow */}
                            <Box
                                sx={{
                                    p: { xs: 2.5, sm: 3.5 },
                                    bgcolor: "primary.50",
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    color="primary.main"
                                    sx={{
                                        display: "block",
                                        textTransform: "uppercase",
                                        letterSpacing: 0.6,
                                        mb: 2,
                                    }}
                                >
                                    Na prática com o PrismaFlow
                                </Typography>

                                <Stack spacing={1.75}>
                                    {PRISMAFLOW_ROUTINE.map((item) => (
                                        <Stack
                                            key={item}
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="flex-start"
                                        >
                                            <Box
                                                sx={{
                                                    mt: 0.2,
                                                    width: 20,
                                                    height: 20,
                                                    borderRadius: "50%",
                                                    bgcolor: "primary.main",
                                                    color: "#ffffff",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    flexShrink: 0,
                                                }}
                                            >
                                                <Check size={12} strokeWidth={2.5} />
                                            </Box>
                                            <Typography
                                                variant="body2"
                                                color="text.primary"
                                                fontWeight={500}
                                                lineHeight={1.6}
                                            >
                                                {item}
                                            </Typography>
                                        </Stack>
                                    ))}
                                </Stack>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}