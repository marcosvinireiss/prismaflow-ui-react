// Ficha de Receita: Preenche automaticamente com fade-in a 
// matriz clínica OD × OE (Longe + Adição + Perto calculado) 
// e exibe o resumo do cliente + CTA Adicionar receita à venda.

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

const COLUMNS = ["Esférico", "Cilíndrico", "Eixo", "DNP", "Altura"];

export default function Step1PrescriptionMatrix({
    onNextStep,
}: Step1PrescriptionMatrixProps) {
    return (
        <Fade in timeout={350}>
            <Box>
                {/* Cabeçalho da Etapa */}
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={1.5}
                    mb={2.5}
                >
                    <Stack direction="row" alignItems="center" spacing={1.25}>
                        <Box
                            sx={{
                                width: 34,
                                height: 34,
                                borderRadius: 1.5,
                                bgcolor: "primary.50",
                                color: "primary.main",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <User size={17} />
                        </Box>
                        <Box>
                            <Typography variant="subtitle1" fontWeight={700}>
                                Cliente: Helena Soares • Receita Multifocal
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Graus preenchidos lado a lado (OD × OE) com cálculo
                                automático de perto pela adição (+2,00)
                            </Typography>
                        </Box>
                    </Stack>

                    <Chip
                        icon={<CheckCircle2 size={14} />}
                        label="Validade: 12 meses"
                        size="small"
                        color="success"
                        variant="outlined"
                        sx={{ fontWeight: 600 }}
                    />
                </Stack>

                {/* Matrizes Longe e Perto Lado a Lado */}
                <Grid container spacing={2} mb={3}>
                    {/* Bloco Longe */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2,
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
                                    <Eye size={15} />
                                    <Typography variant="caption" fontWeight={700}>
                                        GRAU DE LONGE
                                    </Typography>
                                </Stack>
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    color="primary.main"
                                >
                                    Adição: +2,00
                                </Typography>
                            </Stack>

                            {/* Cabeçalho */}
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "48px repeat(5, 1fr)",
                                    gap: 0.5,
                                    pb: 0.75,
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
                                        fontSize="0.68rem"
                                    >
                                        {col}
                                    </Typography>
                                ))}
                            </Box>

                            {/* Linha OD */}
                            <Box
                                sx={(theme) => ({
                                    display: "grid",
                                    gridTemplateColumns: "48px repeat(5, 1fr)",
                                    gap: 0.5,
                                    py: 1,
                                    px: 0.5,
                                    mt: 0.75,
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
                                    sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }}
                                />
                                <Typography variant="caption" fontWeight={700}>+1,50</Typography>
                                <Typography variant="caption" fontWeight={600}>-0,50</Typography>
                                <Typography variant="caption" fontWeight={600}>180°</Typography>
                                <Typography variant="caption" fontWeight={600}>32,0</Typography>
                                <Typography variant="caption" fontWeight={600}>18,5</Typography>
                            </Box>

                            {/* Linha OE */}
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "48px repeat(5, 1fr)",
                                    gap: 0.5,
                                    py: 1,
                                    px: 0.5,
                                    mt: 0.5,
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
                                    sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }}
                                />
                                <Typography variant="caption" fontWeight={700}>+1,75</Typography>
                                <Typography variant="caption" fontWeight={600}>-0,75</Typography>
                                <Typography variant="caption" fontWeight={600}>175°</Typography>
                                <Typography variant="caption" fontWeight={600}>31,5</Typography>
                                <Typography variant="caption" fontWeight={600}>18,5</Typography>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Bloco Perto (Calculado Automaticamente) */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2,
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
                                    <Eye size={15} />
                                    <Typography variant="caption" fontWeight={700}>
                                        GRAU DE PERTO (AUTOMÁTICO)
                                    </Typography>
                                </Stack>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    fontWeight={600}
                                >
                                    Longe + Adição
                                </Typography>
                            </Stack>

                            {/* Cabeçalho */}
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "48px repeat(5, 1fr)",
                                    gap: 0.5,
                                    pb: 0.75,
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
                                        fontSize="0.68rem"
                                    >
                                        {col}
                                    </Typography>
                                ))}
                            </Box>

                            {/* Linha OD Perto */}
                            <Box
                                sx={(theme) => ({
                                    display: "grid",
                                    gridTemplateColumns: "48px repeat(5, 1fr)",
                                    gap: 0.5,
                                    py: 1,
                                    px: 0.5,
                                    mt: 0.75,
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
                                    sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }}
                                />
                                <Typography variant="caption" fontWeight={700} color="primary.main">
                                    +3,50
                                </Typography>
                                <Typography variant="caption" fontWeight={600}>-0,50</Typography>
                                <Typography variant="caption" fontWeight={600}>180°</Typography>
                                <Typography variant="caption" fontWeight={600}>30,0</Typography>
                                <Typography variant="caption" fontWeight={600}>—</Typography>
                            </Box>

                            {/* Linha OE Perto */}
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "48px repeat(5, 1fr)",
                                    gap: 0.5,
                                    py: 1,
                                    px: 0.5,
                                    mt: 0.5,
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
                                    sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }}
                                />
                                <Typography variant="caption" fontWeight={700} color="primary.main">
                                    +3,75
                                </Typography>
                                <Typography variant="caption" fontWeight={600}>-0,75</Typography>
                                <Typography variant="caption" fontWeight={600}>175°</Typography>
                                <Typography variant="caption" fontWeight={600}>29,5</Typography>
                                <Typography variant="caption" fontWeight={600}>—</Typography>
                            </Box>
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
                        Adicionar receita à venda
                    </Button>
                </Stack>
            </Box>
        </Fade>
    );
}