import { useFormContext, Controller } from "react-hook-form";
import { FrameMaterialTypeLabels } from "@/modules/sales/types/salesTypes";
import {
    Box,
    Typography,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Grid,
} from "@mui/material";
import type { Sale } from "@/modules/sales/types/salesTypes";

interface FrameDetailsFormProps {
    index: number;
}

export default function FrameDetailsForm({ index }: FrameDetailsFormProps) {
    const { control } = useFormContext<Sale>();

    return (
        <Box
            sx={{
                p: 1.5,
                mx: 2,
                mb: 2,
                borderRadius: 1.5,
                bgcolor: "action.hover",
                my: 1.5,
            }}
        >
            <Typography
                variant="caption"
                fontWeight={600}
                color="text.secondary"
                sx={{
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    display: "block",
                    mb: 1.25,
                }}
            >
                Detalhes da armação
            </Typography>

            <Grid container spacing={1.5}>
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                        name={`productItems.${index}.frameDetails.reference`}
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Referência"
                                placeholder="Ex: RB1234"
                                fullWidth
                                size="small"
                                sx={{ bgcolor: "background.paper" }}
                                value={field.value || ""}
                                onChange={(e) => field.onChange(e.target.value || null)}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                        name={`productItems.${index}.frameDetails.color`}
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Cor"
                                placeholder="Ex: Preto Fosco"
                                fullWidth
                                size="small"
                                sx={{ bgcolor: "background.paper" }}
                                value={field.value || ""}
                                onChange={(e) => field.onChange(e.target.value || null)}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                        name={`productItems.${index}.frameDetails.material`}
                        control={control}
                        defaultValue="ACETATE"
                        rules={{ required: "O material é obrigatório" }}
                        render={({ field, fieldState: { error } }) => (
                            <FormControl
                                fullWidth
                                size="small"
                                error={!!error}
                                sx={{ bgcolor: "background.paper" }}
                            >
                                <InputLabel>Material *</InputLabel>
                                <Select
                                    {...field}
                                    label="Material *"
                                    value={field.value ?? "ACETATE"}
                                >
                                    {Object.entries(FrameMaterialTypeLabels).map(
                                        ([value, label]) => (
                                            <MenuItem key={value} value={value}>
                                                {label}
                                            </MenuItem>
                                        )
                                    )}
                                </Select>
                            </FormControl>
                        )}
                    />
                </Grid>
            </Grid>
        </Box>
    );
}