import {
    Box,
    Container,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { Check, X } from "lucide-react";

const TRADITIONAL_PAINS = [
    "Mensalidades altas cobrando por módulos que uma ótica enxuta nunca usa",
    "Telas cheias de campos técnicos confusos que travam o atendimento no balcão",
    "Implantação demorada e suporte lento quando você precisa fechar uma venda",
    "Controle de crediário e carnês feito no papel ou em planilhas separadas",
];

const PRISMAFLOW_WINS = [
    "Tudo o que sua ótica precisa no dia a dia, sem cobranças escondidas",
    "Receituário clínico intuitivo (OD × OE) com cálculo automático de perto",
    "Carnê próprio pronto para imprimir em A4 com a marca da sua loja",
    "Interface rápida, clara e com modo escuro — sua equipe aprende em minutos",
];

export default function PainSolutionSection() {
    return (
        <Box
            id="comparativo"
            component="section"
            sx={{
                py: { xs: 8, md: 11 },
                borderTop: "1px solid",
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Container maxWidth="lg">
                <Stack spacing={1.5} textAlign="center" maxWidth={680} mx="auto" mb={6}>
                    <Typography
                        variant="caption"
                        fontWeight={700}
                        color="primary.main"
                        sx={{ textTransform: "uppercase", letterSpacing: 1 }}
                    >
                        Feito para a realidade da sua ótica
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "1.65rem", md: "2.15rem" },
                            fontWeight: 700,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Você não precisa de um ERP gigante e caro para ter controle total
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Sistemas genéricos foram feitos para grandes redes. O PrismaFlow nasceu
                        para dar agilidade a óticas de pequeno e médio porte.
                    </Typography>
                </Stack>

                <Grid container spacing={3} alignItems="stretch">
                    {/* Coluna 1: Sistemas Tradicionais */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 3, sm: 4 },
                                height: "100%",
                                borderRadius: 3,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.default",
                            }}
                        >
                            <Typography
                                variant="subtitle1"
                                fontWeight={700}
                                color="text.secondary"
                                mb={2.5}
                            >
                                ERPs tradicionais e complexos
                            </Typography>

                            <Stack spacing={2}>
                                {TRADITIONAL_PAINS.map((pain) => (
                                    <Stack key={pain} direction="row" spacing={1.5} alignItems="flex-start">
                                        <Box
                                            sx={{
                                                mt: 0.25,
                                                width: 22,
                                                height: 22,
                                                borderRadius: "50%",
                                                bgcolor: "error.50",
                                                color: "error.main",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <X size={13} strokeWidth={2.5} />
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                                            {pain}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>

                    {/* Coluna 2: PrismaFlow */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 3, sm: 4 },
                                height: "100%",
                                borderRadius: 3,
                                border: "1.5px solid",
                                borderColor: "primary.main",
                                bgcolor: "primary.50",
                            }}
                        >
                            <Typography
                                variant="subtitle1"
                                fontWeight={700}
                                color="primary.main"
                                mb={2.5}
                            >
                                Com o PrismaFlow
                            </Typography>

                            <Stack spacing={2}>
                                {PRISMAFLOW_WINS.map((win) => (
                                    <Stack key={win} direction="row" spacing={1.5} alignItems="flex-start">
                                        <Box
                                            sx={{
                                                mt: 0.25,
                                                width: 22,
                                                height: 22,
                                                borderRadius: "50%",
                                                bgcolor: "primary.main",
                                                color: "#ffffff",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <Check size={13} strokeWidth={2.5} />
                                        </Box>
                                        <Typography
                                            variant="body2"
                                            color="text.primary"
                                            fontWeight={500}
                                            lineHeight={1.6}
                                        >
                                            {win}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}