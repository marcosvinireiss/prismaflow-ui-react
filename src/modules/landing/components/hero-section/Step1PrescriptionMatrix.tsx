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
import { alpha } from "@mui/material/styles";
import { ArrowRight, CheckCircle2, Eye, User } from "lucide-react";

type Step1PrescriptionMatrixProps = {
    onNextStep: () => void;
};

const COLUMNS = ["Esf.", "Cil.", "Eixo", "DNP", "Alt."];

export default function Step1PrescriptionMatrix({
    onNextStep,
}: Step1PrescriptionMatrixProps) {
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
                    <Stack direction="row" alignItems="center" spacing={1.25}>
                        <Box
                            sx={{
                                width: { xs: 28, sm: 34 },
                                height: { xs: 28, sm: 34 },
                                borderRadius: 1.5,
                                bgcolor: "primary.50",
                                color: "primary.main",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                            }}
                        >
                            <User size={15} />
                        </Box>
                        <Box>
                            <Typography
                                variant="subtitle1"
                                fontWeight={700}
                                sx={{ fontSize: { xs: "0.9rem", sm: "1rem" }, lineHeight: 1.25 }}
                            >
                                Helena Soares • Receita Multifocal
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                                sx={{ fontSize: { xs: "0.72rem", sm: "0.78rem" }, lineHeight: 1.35 }}
                            >
                                Adição +2,00 calculada automaticamente no grau de perto
                            </Typography>
                        </Box>
                    </Stack>

                    <Chip
                        icon={<CheckCircle2 size={13} />}
                        label="12 meses"
                        size="small"
                        color="success"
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
                    {/* Bloco Longe */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Fade in timeout={550} style={{ transitionDelay: "220ms" }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 1.25, sm: 2 },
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
                                    mb={{ xs: 0.6, sm: 1.25 }}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.75}>
                                        <Eye size={14} />
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                            sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                        >
                                            GRAU DE LONGE
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        variant="caption"
                                        fontWeight={700}
                                        color="primary.main"
                                        sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                    >
                                        Adição: +2,00
                                    </Typography>
                                </Stack>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "38px repeat(5, 1fr)",
                                        gap: 0.5,
                                        pb: 0.4,
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        textAlign: "center",
                                    }}
                                >
                                    <Box />
                                    {COLUMNS.map((col) => (
                                        <Typography
                                            key={col}
                                            variant="caption"
                                            color="text.secondary"
                                            fontWeight={600}
                                            fontSize="0.64rem"
                                        >
                                            {col}
                                        </Typography>
                                    ))}
                                </Box>

                                <Box
                                    sx={(theme) => ({
                                        display: "grid",
                                        gridTemplateColumns: "38px repeat(5, 1fr)",
                                        gap: 0.5,
                                        py: { xs: 0.55, sm: 0.9 },
                                        px: 0.5,
                                        mt: 0.45,
                                        borderRadius: 1.25,
                                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                                        alignItems: "center",
                                        textAlign: "center",
                                        fontVariantNumeric: "tabular-nums",
                                    })}
                                >
                                    <Chip
                                        label="OD"
                                        size="small"
                                        color="primary"
                                        sx={{ height: 18, fontSize: "0.62rem", fontWeight: 700 }}
                                    />
                                    <Typography variant="caption" fontWeight={700}>+1,50</Typography>
                                    <Typography variant="caption" fontWeight={600}>-0,50</Typography>
                                    <Typography variant="caption" fontWeight={600}>180°</Typography>
                                    <Typography variant="caption" fontWeight={600}>32,0</Typography>
                                    <Typography variant="caption" fontWeight={600}>18,5</Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "38px repeat(5, 1fr)",
                                        gap: 0.5,
                                        py: { xs: 0.55, sm: 0.9 },
                                        px: 0.5,
                                        mt: 0.45,
                                        borderRadius: 1.25,
                                        bgcolor: "background.paper",
                                        alignItems: "center",
                                        textAlign: "center",
                                        fontVariantNumeric: "tabular-nums",
                                    }}
                                >
                                    <Chip
                                        label="OE"
                                        size="small"
                                        variant="outlined"
                                        sx={{ height: 18, fontSize: "0.62rem", fontWeight: 700 }}
                                    />
                                    <Typography variant="caption" fontWeight={700}>+1,75</Typography>
                                    <Typography variant="caption" fontWeight={600}>-0,75</Typography>
                                    <Typography variant="caption" fontWeight={600}>175°</Typography>
                                    <Typography variant="caption" fontWeight={600}>31,5</Typography>
                                    <Typography variant="caption" fontWeight={600}>18,5</Typography>
                                </Box>
                            </Paper>
                        </Fade>
                    </Grid>

                    {/* Bloco Perto */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Fade in timeout={550} style={{ transitionDelay: "460ms" }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 1.25, sm: 2 },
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
                                    mb={{ xs: 0.6, sm: 1.25 }}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.75}>
                                        <Eye size={14} />
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                            sx={{ fontSize: { xs: "0.68rem", sm: "0.75rem" } }}
                                        >
                                            GRAU DE PERTO (AUTOMÁTICO)
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        fontWeight={600}
                                        sx={{
                                            fontSize: { xs: "0.66rem", sm: "0.75rem" },
                                            display: { xs: "none", sm: "block" },
                                        }}
                                    >
                                        Longe + Adição
                                    </Typography>
                                </Stack>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "38px repeat(5, 1fr)",
                                        gap: 0.5,
                                        pb: 0.4,
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        textAlign: "center",
                                    }}
                                >
                                    <Box />
                                    {COLUMNS.map((col) => (
                                        <Typography
                                            key={col}
                                            variant="caption"
                                            color="text.secondary"
                                            fontWeight={600}
                                            fontSize="0.64rem"
                                        >
                                            {col}
                                        </Typography>
                                    ))}
                                </Box>

                                <Box
                                    sx={(theme) => ({
                                        display: "grid",
                                        gridTemplateColumns: "38px repeat(5, 1fr)",
                                        gap: 0.5,
                                        py: { xs: 0.55, sm: 0.9 },
                                        px: 0.5,
                                        mt: 0.45,
                                        borderRadius: 1.25,
                                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                                        alignItems: "center",
                                        textAlign: "center",
                                        fontVariantNumeric: "tabular-nums",
                                    })}
                                >
                                    <Chip
                                        label="OD"
                                        size="small"
                                        color="primary"
                                        sx={{ height: 18, fontSize: "0.62rem", fontWeight: 700 }}
                                    />
                                    <Typography variant="caption" fontWeight={700} color="primary.main">
                                        +3,50
                                    </Typography>
                                    <Typography variant="caption" fontWeight={600}>-0,50</Typography>
                                    <Typography variant="caption" fontWeight={600}>180°</Typography>
                                    <Typography variant="caption" fontWeight={600}>30,0</Typography>
                                    <Typography variant="caption" fontWeight={600}>-</Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "38px repeat(5, 1fr)",
                                        gap: 0.5,
                                        py: { xs: 0.55, sm: 0.9 },
                                        px: 0.5,
                                        mt: 0.45,
                                        borderRadius: 1.25,
                                        bgcolor: "background.paper",
                                        alignItems: "center",
                                        textAlign: "center",
                                        fontVariantNumeric: "tabular-nums",
                                    }}
                                >
                                    <Chip
                                        label="OE"
                                        size="small"
                                        variant="outlined"
                                        sx={{ height: 18, fontSize: "0.62rem", fontWeight: 700 }}
                                    />
                                    <Typography variant="caption" fontWeight={700} color="primary.main">
                                        +3,75
                                    </Typography>
                                    <Typography variant="caption" fontWeight={600}>-0,75</Typography>
                                    <Typography variant="caption" fontWeight={600}>175°</Typography>
                                    <Typography variant="caption" fontWeight={600}>29,5</Typography>
                                    <Typography variant="caption" fontWeight={600}>-</Typography>
                                </Box>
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
                        Graus conferidos. Agora vincule esta receita diretamente ao pedido:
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
                        Adicionar receita à venda
                    </Button>
                </Stack>
            </Fade>
        </Box>
    );
}