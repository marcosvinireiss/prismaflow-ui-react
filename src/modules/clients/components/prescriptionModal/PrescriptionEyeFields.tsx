import { Box, Chip, Grid, Stack, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import AdditionInput from "@/components/imask/protocolo/AdditionInput";
import AxisInput from "@/components/imask/protocolo/AxisInput";
import CylindricalInput from "@/components/imask/protocolo/CylindricalInput";
import DnpInput from "@/components/imask/protocolo/DnpInput";
import PellicleInput from "@/components/imask/protocolo/PellicleInput";
import SphericalInput from "@/components/imask/protocolo/SphericalInput";
import { usePrescriptionValidation } from "../../hooks/usePrescriptionValidation";
import {
    getAxisFieldName,
    getCylindricalFieldName,
    getDnpFieldName,
    getPellicleFieldName,
    getSphericalFieldName,
    type AdditionFieldName,
    type EyeSide,
    type VisionType,
} from "../../hooks/usePrescriptionFormBehavior";
import type { CreatePrescriptionPayload } from "../../types/prescriptionTypes";

type PrescriptionEyeFieldsProps = {
    eye: EyeSide;
    vision: VisionType;
    isAutoNearLens: boolean;
    showAddition: boolean;
    showPellicle: boolean;
};

export default function PrescriptionEyeFields({
    eye,
    vision,
    isAutoNearLens,
    showAddition,
    showPellicle,
}: PrescriptionEyeFieldsProps) {
    const { control } = useFormContext<CreatePrescriptionPayload>();
    const validation = usePrescriptionValidation();

    const isOd = eye === "od";
    const isNear = vision === "near";
    const additionName: AdditionFieldName = isOd ? "additionRight" : "additionLeft";
    const shouldShowAdditionFirst = isNear && isAutoNearLens;
    const shouldShowAddition = isNear && showAddition;
    const fieldPrefix = isOd ? "Od" : "Oe";

    const sphericalName = getSphericalFieldName(eye, vision);
    const cylindricalName = getCylindricalFieldName(eye, vision);
    const axisName = getAxisFieldName(eye, vision);
    const dnpName = getDnpFieldName(eye, vision);
    const pellicleName = getPellicleFieldName(eye, vision);

    // Conta quantos campos serão exibidos na linha para distribuir o Grid perfeitamente em 12 colunas
    const totalFields =
        4 + // Esférico, Cilíndrico, Eixo, DNP
        (shouldShowAddition ? 1 : 0) +
        (showPellicle ? 1 : 0);

    const colSpanMd = totalFields === 6 ? 2 : totalFields === 5 ? 2.4 : 3;

    const additionController = (
        <Grid key="addition" size={{ xs: 6, sm: 4, md: colSpanMd }}>
            <Controller
                name={additionName}
                control={control}
                rules={{
                    validate: isOd
                        ? validation.validateAdditionRight
                        : validation.validateAdditionLeft,
                }}
                render={({ field, fieldState }) => (
                    <AdditionInput
                        label="Adição"
                        size="small"
                        fullWidth
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        helperText={fieldState.error?.message}
                    />
                )}
            />
        </Grid>
    );

    return (
        <Box
            sx={{
                p: 1.5,
                borderRadius: 1.5,
                bgcolor: "action.hover",
            }}
        >
            {/* Identificador compacto do Olho */}
            <Stack direction="row" alignItems="center" spacing={1} mb={1.25}>
                <Chip
                    label={isOd ? "OD" : "OE"}
                    size="small"
                    color={isOd ? "primary" : "default"}
                    variant={isOd ? "filled" : "outlined"}
                    sx={{
                        height: 22,
                        fontWeight: 700,
                        fontSize: "0.72rem",
                    }}
                />
                <Typography variant="body2" fontWeight={600}>
                    {isOd ? "Olho Direito" : "Olho Esquerdo"}
                </Typography>
            </Stack>

            <Grid container spacing={1.25}>
                {shouldShowAdditionFirst && additionController}

                <Grid size={{ xs: 6, sm: 4, md: colSpanMd }}>
                    <Controller
                        name={sphericalName}
                        control={control}
                        rules={{
                            validate:
                                fieldPrefix === "Od"
                                    ? isNear
                                        ? validation.validateOdSphericalNear
                                        : validation.validateOdSphericalFar
                                    : isNear
                                        ? validation.validateOeSphericalNear
                                        : validation.validateOeSphericalFar,
                        }}
                        render={({ field, fieldState }) => (
                            <SphericalInput
                                label="Esférico"
                                size="small"
                                fullWidth
                                sx={{ bgcolor: "background.paper" }}
                                value={field.value ?? ""}
                                onChange={field.onChange}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 6, sm: 4, md: colSpanMd }}>
                    <Controller
                        name={cylindricalName}
                        control={control}
                        rules={{
                            validate:
                                fieldPrefix === "Od"
                                    ? isNear
                                        ? validation.validateOdCylindricalNear
                                        : validation.validateOdCylindricalFar
                                    : isNear
                                        ? validation.validateOeCylindricalNear
                                        : validation.validateOeCylindricalFar,
                        }}
                        render={({ field, fieldState }) => (
                            <CylindricalInput
                                label="Cilíndrico"
                                size="small"
                                fullWidth
                                sx={{ bgcolor: "background.paper" }}
                                value={field.value ?? ""}
                                onChange={field.onChange}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 6, sm: 4, md: colSpanMd }}>
                    <Controller
                        name={axisName}
                        control={control}
                        rules={{
                            validate:
                                fieldPrefix === "Od"
                                    ? isNear
                                        ? validation.validateOdAxisNear
                                        : validation.validateOdAxisFar
                                    : isNear
                                        ? validation.validateOeAxisNear
                                        : validation.validateOeAxisFar,
                        }}
                        render={({ field, fieldState }) => (
                            <AxisInput
                                label="Eixo"
                                size="small"
                                fullWidth
                                sx={{ bgcolor: "background.paper" }}
                                value={field.value ?? ""}
                                onChange={field.onChange}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 6, sm: 4, md: colSpanMd }}>
                    <Controller
                        name={dnpName}
                        control={control}
                        rules={{ validate: validation.validateDNP }}
                        render={({ field, fieldState }) => (
                            <DnpInput
                                label="DNP (mm)"
                                size="small"
                                fullWidth
                                sx={{ bgcolor: "background.paper" }}
                                value={field.value ?? ""}
                                onChange={field.onChange}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />
                </Grid>

                {showPellicle && (
                    <Grid size={{ xs: 6, sm: 4, md: colSpanMd }}>
                        <Controller
                            name={pellicleName}
                            control={control}
                            render={({ field }) => (
                                <PellicleInput
                                    label="Película"
                                    size="small"
                                    fullWidth
                                    sx={{ bgcolor: "background.paper" }}
                                    value={field.value ?? ""}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                    </Grid>
                )}

                {shouldShowAddition && !shouldShowAdditionFirst && additionController}
            </Grid>
        </Box>
    );
}