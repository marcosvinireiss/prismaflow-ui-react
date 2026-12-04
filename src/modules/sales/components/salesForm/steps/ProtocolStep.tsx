import { Controller, useFormContext } from "react-hook-form";
import { Box, Typography, TextField, Grid } from "@mui/material";
import type { SalePayload } from "@/modules/sales/types/salesTypes";
import { useEffect } from "react";

export default function ProtocolStep() {
    const { control, setValue, watch } = useFormContext<SalePayload>();
    const protocol = watch("protocol");

    useEffect(() => {
        if (!protocol) setValue("protocol", { book: "", page: null, os: "" });
    }, [protocol, setValue]);

    return (
        <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Controle interno de livro, página ou ordem de serviço.
            </Typography>

            <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                        name="protocol.book"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                size="small"
                                label="Livro"
                                placeholder="Ex: 1"
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                        name="protocol.page"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                type="number"
                                size="small"
                                label="Página"
                                placeholder="Ex: 20"
                                inputProps={{ min: 0 }}
                                value={field.value ?? ""}
                                onChange={(event) => {
                                    const value = event.target.value;
                                    field.onChange(value === "" ? null : Number(value));
                                }}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                        name="protocol.os"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                size="small"
                                label="Ordem de Serviço (OS)"
                                placeholder="Ex: OS001"
                            />
                        )}
                    />
                </Grid>
            </Grid>
        </Box>
    );
}