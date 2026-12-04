import { useFormContext, useFieldArray } from "react-hook-form";
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Typography,
} from "@mui/material";
import { Trash2 } from "lucide-react";
import type { SalePayload } from "@/modules/sales/types/salesTypes";
import type { OpticalService } from "@/modules/opticalservices/types/opticalServiceTypes";

export default function SaleServiceTable() {
    const { control } = useFormContext<SalePayload>();

    const { fields, remove } = useFieldArray({
        control,
        name: "serviceItems",
    });

    if (fields.length === 0) {
        return (
            <Paper
                elevation={0}
                variant="outlined"
                sx={{ p: 3, textAlign: "center", borderStyle: "dashed", borderRadius: 1.5 }}
            >
                <Typography color="text.secondary" variant="body2">
                    Nenhum serviço adicionado à venda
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
                        <TableCell>Serviço</TableCell>
                        <TableCell align="right" sx={{ width: 130 }}>
                            Preço
                        </TableCell>
                        <TableCell align="center" sx={{ width: 64 }} />
                    </TableRow>
                </TableHead>
                <TableBody>
                    {fields.map((item, index) => {
                        const service = item.service as OpticalService;

                        return (
                            <TableRow key={item.id ?? index}>
                                <TableCell>
                                    <Typography variant="body2" fontWeight={600}>
                                        {service?.name || "Serviço não encontrado"}
                                    </Typography>
                                    {service?.description && (
                                        <Typography variant="caption" color="text.secondary">
                                            {service.description}
                                        </Typography>
                                    )}
                                </TableCell>

                                <TableCell align="right">
                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                        color="primary.main"
                                    >
                                        {(service?.price || 0).toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </Typography>
                                </TableCell>

                                <TableCell align="center">
                                    <IconButton
                                        size="small"
                                        color="error"
                                        onClick={() => remove(index)}
                                    >
                                        <Trash2 size={16} />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
}