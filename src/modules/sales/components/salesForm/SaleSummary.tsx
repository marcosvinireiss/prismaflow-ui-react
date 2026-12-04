import { useFormContext } from "react-hook-form";
import CurrencyInput from "@/components/imask/CurrencyInput";
import {
    Paper,
    Typography,
    Stack,
    Divider,
    Box,
    Collapse,
    IconButton,
    Tooltip,
    Button,
    CircularProgress,
} from "@mui/material";
import { Eye } from "lucide-react";
import { useState } from "react";
import type { SalePayload } from "@/modules/sales/types/salesTypes";
import { useSaleFormContext } from "@/modules/sales/context/useSaleFormContext";
import PrescriptionPreview from "./PrescriptionPreview";
import dayjs from "dayjs";

export default function SaleSummary() {
    const { watch, setValue } = useFormContext<SalePayload>();
    const {
        selectedClient,
        selectedPrescription,
        handleSaveDraft,
        handleSubmitSale,
        mode,
        methods,
    } = useSaleFormContext();

    const [showRx, setShowRx] = useState(false);

    const productItems = watch("productItems") ?? [];
    const serviceItems = watch("serviceItems") ?? [];
    const saleDate = watch("saleDate");
    const discount = watch("discount") ?? 0;

    const subtotal =
        productItems.reduce(
            (acc, item) => acc + (item.product?.salePrice ?? 0) * (item.quantity ?? 1),
            0
        ) +
        serviceItems.reduce((acc, item) => acc + (item.service?.price ?? 0), 0);

    const total = Math.max(0, subtotal - discount);
    const hasProducts = productItems.length > 0;
    const isEditMode = mode === "edit";
    const {
        formState: { isSubmitting },
    } = methods;

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Typography
                variant="caption"
                fontWeight={600}
                color="text.secondary"
                sx={{ textTransform: "uppercase", letterSpacing: 0.5, display: "block", mb: 2 }}
            >
                Resumo da Venda
            </Typography>

            <Stack spacing={2}>
                {/* Contexto Rápido: Cliente e Data */}
                <Box
                    sx={{
                        p: 1.5,
                        borderRadius: 1.5,
                        bgcolor: "action.hover",
                    }}
                >
                    <Typography variant="caption" color="text.secondary" display="block">
                        Cliente
                    </Typography>
                    <Typography
                        variant="body2"
                        fontWeight={600}
                        color={selectedClient ? "text.primary" : "text.disabled"}
                    >
                        {selectedClient?.name || "Nenhum cliente selecionado"}
                    </Typography>
                    {saleDate && (
                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.25 }}>
                            Data: {dayjs(saleDate).format("DD/MM/YYYY")}
                        </Typography>
                    )}
                </Box>

                {/* Contagem rápida de itens */}
                <Stack spacing={0.75}>
                    <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                            Produtos ({productItems.length})
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                            {formatCurrency(
                                productItems.reduce(
                                    (acc, i) => acc + (i.product?.salePrice ?? 0) * (i.quantity ?? 1),
                                    0
                                )
                            )}
                        </Typography>
                    </Stack>

                    {serviceItems.length > 0 && (
                        <Stack direction="row" justifyContent="space-between">
                            <Typography variant="body2" color="text.secondary">
                                Serviços ({serviceItems.length})
                            </Typography>
                            <Typography variant="body2" fontWeight={500}>
                                {formatCurrency(
                                    serviceItems.reduce((acc, i) => acc + (i.service?.price ?? 0), 0)
                                )}
                            </Typography>
                        </Stack>
                    )}
                </Stack>

                {/* Receita vinculada (se houver) */}
                {selectedPrescription && (
                    <Box
                        sx={{
                            p: 1.25,
                            borderRadius: 1.5,
                            bgcolor: "action.hover",
                        }}
                    >
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box>
                                <Typography variant="caption" color="text.secondary" display="block">
                                    Receita vinculada
                                </Typography>
                                <Typography variant="body2" fontWeight={500}>
                                    {selectedPrescription.doctorName || "Médico não informado"}
                                </Typography>
                            </Box>
                            <Tooltip title={showRx ? "Ocultar graus" : "Ver graus da receita"}>
                                <IconButton size="small" onClick={() => setShowRx((prev) => !prev)}>
                                    <Eye size={16} />
                                </IconButton>
                            </Tooltip>
                        </Stack>
                        <Collapse in={showRx} timeout="auto" unmountOnExit>
                            <Box sx={{ mt: 1.5 }}>
                                <PrescriptionPreview prescription={selectedPrescription} />
                            </Box>
                        </Collapse>
                    </Box>
                )}

                <Divider />

                {/* Subtotal e Desconto */}
                <Stack spacing={1.5}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="text.secondary">
                            Subtotal
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                            {formatCurrency(subtotal)}
                        </Typography>
                    </Stack>

                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="text.secondary">
                            Desconto
                        </Typography>
                        <CurrencyInput
                            size="small"
                            label=""
                            value={discount}
                            onChange={(val) =>
                                setValue("discount", val ?? 0, {
                                    shouldDirty: true,
                                    shouldValidate: true,
                                })
                            }
                            sx={{ width: 130 }}
                            inputProps={{ min: 0, max: subtotal }}
                        />
                    </Stack>

                    {discount > 0 && (
                        <Stack direction="row" justifyContent="space-between">
                            <Typography variant="caption" color="text.secondary">
                                Desconto aplicado
                            </Typography>
                            <Typography variant="caption" fontWeight={600} color="error.main">
                                - {formatCurrency(discount)}
                            </Typography>
                        </Stack>
                    )}
                </Stack>

                <Divider />

                {/* Total */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle1" fontWeight={700}>
                        Total
                    </Typography>
                    <Typography variant="h5" color="primary.main" fontWeight={700}>
                        {formatCurrency(total)}
                    </Typography>
                </Stack>

                {/* Botões de Ação sempre acessíveis */}
                <Stack spacing={1.25} pt={1}>
                    <Button
                        variant="contained"
                        size="large"
                        fullWidth
                        onClick={methods.handleSubmit(handleSubmitSale)}
                        disabled={isSubmitting || !hasProducts}
                        startIcon={
                            isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined
                        }
                    >
                        {isSubmitting
                            ? "Salvando..."
                            : isEditMode
                                ? "Atualizar Venda"
                                : "Finalizar Venda"}
                    </Button>

                    <Button
                        variant="outlined"
                        fullWidth
                        onClick={handleSaveDraft}
                        disabled={isSubmitting}
                    >
                        Salvar Rascunho
                    </Button>

                    {!hasProducts && (
                        <Typography variant="caption" color="text.secondary" textAlign="center">
                            Adicione ao menos 1 produto para finalizar
                        </Typography>
                    )}
                </Stack>
            </Stack>
        </Paper>
    );
}

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}