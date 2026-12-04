import { Box, Typography, Button, Stack, Chip, CircularProgress } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { useSaleFormContext } from "@/modules/sales/context/useSaleFormContext";

interface SaleFormHeaderProps {
    onBack: () => void;
}

export default function SaleFormHeader({ onBack }: SaleFormHeaderProps) {
    const { mode, existingSale } = useSaleFormContext();
    const isEditMode = mode === "edit";
    const isLoadingSale = isEditMode && !existingSale;

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
                mb: 3,
            }}
        >
            <Box>
                <Button
                    size="small"
                    onClick={onBack}
                    startIcon={<ArrowBack fontSize="small" />}
                    sx={{ mb: 0.5, ml: -1, color: "text.secondary" }}
                >
                    Voltar para vendas
                </Button>

                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Typography variant="h5" fontWeight={700}>
                        {isEditMode ? `Editar Venda #${existingSale?.id ?? ""}` : "Nova Venda"}
                    </Typography>

                    {isEditMode && isLoadingSale && (
                        <Chip
                            icon={<CircularProgress size={14} />}
                            label="Carregando..."
                            size="small"
                            variant="outlined"
                        />
                    )}
                </Stack>

                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Preencha as etapas abaixo e acompanhe o resumo ao lado.
                </Typography>
            </Box>
        </Box>
    );
}