import React from "react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    TextField,
    Typography,
} from "@mui/material";
import { Trash2 } from "lucide-react";
import type { SalePayload, SaleProductItem } from "@/modules/sales/types/salesTypes";
import { ProductCategoryLabels } from "@/modules/products/types/productTypes";
import { useSaleFormContext } from "@/modules/sales/context/useSaleFormContext";
import FrameDetailsForm from "./FrameDetailsForm";

export default function SaleProductTable() {
    const { control } = useFormContext<SalePayload>();
    const { handleRemoveProduct } = useSaleFormContext();

    const { fields } = useFieldArray({ control, name: "productItems" });

    if (fields.length === 0) {
        return (
            <Paper
                elevation={0}
                variant="outlined"
                sx={{ p: 3, textAlign: "center", borderStyle: "dashed", borderRadius: 1.5 }}
            >
                <Typography color="text.secondary" variant="body2">
                    Nenhum produto adicionado à venda
                </Typography>
            </Paper>
        );
    }

    return (
        <TableContainer
            component={Paper}
            elevation={0}
            variant="outlined"
            sx={{ borderRadius: 1.5 }}
        >
            <Table size="small">
                <TableHead>
                    <TableRow sx={{ bgcolor: "action.hover" }}>
                        <TableCell>Produto</TableCell>
                        <TableCell align="center" sx={{ width: 100 }}>
                            Qtd.
                        </TableCell>
                        <TableCell align="right" sx={{ width: 120 }}>
                            Unitário
                        </TableCell>
                        <TableCell align="right" sx={{ width: 120 }}>
                            Subtotal
                        </TableCell>
                        <TableCell align="center" sx={{ width: 64 }} />
                    </TableRow>
                </TableHead>
                <TableBody>
                    {fields.map((item, index) => {
                        const productItem = item as unknown as SaleProductItem;
                        const product = productItem.product;
                        const quantity = productItem.quantity ?? 0;
                        const unitPrice = product?.salePrice ?? 0;
                        const isFrame = product?.category === "FRAME";

                        const meta = [
                            product?.category ? ProductCategoryLabels[product.category] : null,
                            product?.brand?.name,
                        ]
                            .filter(Boolean)
                            .join(" • ");

                        return (
                            <React.Fragment key={item.id ?? index}>
                                <TableRow
                                    sx={{
                                        ...(isFrame && { "& td": { borderBottom: "none" } }),
                                    }}
                                >
                                    <TableCell>
                                        <Typography variant="body2" fontWeight={600}>
                                            {product?.name || "Produto não encontrado"}
                                        </Typography>
                                        {meta && (
                                            <Typography variant="caption" color="text.secondary">
                                                {meta}
                                            </Typography>
                                        )}
                                    </TableCell>

                                    <TableCell align="center">
                                        <Controller
                                            control={control}
                                            name={`productItems.${index}.quantity`}
                                            rules={{
                                                required: "Obrigatória",
                                                min: { value: 1, message: "Mín. 1" },
                                            }}
                                            render={({ field, fieldState: { error } }) => (
                                                <TextField
                                                    {...field}
                                                    type="number"
                                                    size="small"
                                                    error={!!error}
                                                    sx={{
                                                        width: 72,
                                                        "& .MuiInputBase-input": {
                                                            textAlign: "center",
                                                            py: 0.75,
                                                        },
                                                    }}
                                                    inputProps={{ min: 1, step: 1 }}
                                                    onChange={(e) => {
                                                        const value = parseInt(e.target.value, 10);
                                                        field.onChange(isNaN(value) ? 1 : value);
                                                    }}
                                                />
                                            )}
                                        />
                                    </TableCell>

                                    <TableCell align="right">
                                        <Typography variant="body2" color="text.secondary">
                                            {unitPrice.toLocaleString("pt-BR", {
                                                style: "currency",
                                                currency: "BRL",
                                            })}
                                        </Typography>
                                    </TableCell>

                                    <TableCell align="right">
                                        <Typography
                                            variant="body2"
                                            fontWeight={600}
                                            color="primary.main"
                                        >
                                            {(quantity * unitPrice).toLocaleString("pt-BR", {
                                                style: "currency",
                                                currency: "BRL",
                                            })}
                                        </Typography>
                                    </TableCell>

                                    <TableCell align="center">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => handleRemoveProduct(index)}
                                        >
                                            <Trash2 size={16} />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>

                                {isFrame && (
                                    <TableRow>
                                        <TableCell colSpan={5} sx={{ p: 0 }}>
                                            <FrameDetailsForm index={index} />
                                        </TableCell>
                                    </TableRow>
                                )}
                            </React.Fragment>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
}