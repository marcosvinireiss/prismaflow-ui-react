import {
    Stack,
    TextField,
    Button,
    CircularProgress,
    DialogActions,
    Typography,
    Box,
    MenuItem,
    Divider,
    Grid,
    Chip,
    Tooltip,
} from "@mui/material";
import { Copy } from "lucide-react";
import { FormProvider, Controller, useFormContext, type UseFormReturn } from "react-hook-form";
import OpticalCenterInput from "@/components/imask/protocolo/OpticalCenterInput";
import {
    usePrescriptionFormBehavior,
    type VisionType,
} from "../../hooks/usePrescriptionFormBehavior";
import { usePrescriptionValidation } from "../../hooks/usePrescriptionValidation";
import type { CreatePrescriptionPayload } from "../../types/prescriptionTypes";
import PrescriptionEyeFields from "./PrescriptionEyeFields";

type PrescriptionControllerType = {
    methods: UseFormReturn<CreatePrescriptionPayload>;
    inputRef: React.RefObject<HTMLInputElement | null>;
    handleSubmit: (e?: React.BaseSyntheticEvent) => void;
    creating: boolean;
    updating: boolean;
    isCreate: boolean;
    saveDraft: () => void;
    clearDraft: () => void;
    hasDraft: boolean;
    hasUnsavedChanges: boolean;
};

type PrescriptionFormProps = {
    controller: PrescriptionControllerType;
    onClose: () => void;
};

export default function PrescriptionForm({
    controller,
    onClose,
}: PrescriptionFormProps) {
    const {
        methods,
        inputRef,
        creating,
        updating,
        isCreate,
        handleSubmit,
        saveDraft,
        clearDraft,
        hasDraft,
    } = controller;

    return (
        <FormProvider {...methods}>
            <PrescriptionFormContent
                inputRef={inputRef}
                creating={creating}
                updating={updating}
                isCreate={isCreate}
                onClose={onClose}
                handleSubmit={handleSubmit}
                saveDraft={saveDraft}
                clearDraft={clearDraft}
                hasDraft={hasDraft}
            />
        </FormProvider>
    );
}

type PrescriptionFormContentProps = {
    inputRef: React.RefObject<HTMLInputElement | null>;
    creating: boolean;
    updating: boolean;
    isCreate: boolean;
    onClose: () => void;
    handleSubmit: (e?: React.BaseSyntheticEvent) => void;
    saveDraft: () => void;
    clearDraft: () => void;
    hasDraft: boolean;
};

function PrescriptionFormContent({
    inputRef,
    creating,
    updating,
    isCreate,
    onClose,
    handleSubmit,
}: PrescriptionFormContentProps) {
    const methods = useFormContext<CreatePrescriptionPayload>();
    const { control, register, formState, getValues, setValue } = methods;
    const validation = usePrescriptionValidation();
    const {
        isMonofocal,
        monofocalVisionType,
        showAddition,
        showPellicle,
        showNearVision,
        isAutoNearLens,
    } = usePrescriptionFormBehavior(methods);

    const handleFormSubmit = async (e?: React.BaseSyntheticEvent) => {
        e?.preventDefault();
        e?.stopPropagation();
        handleSubmit(e);
    };

    // Atalho rápido para copiar medidas de OD para OE
    const handleCopyOdToOe = (vision: VisionType) => {
        const opts = { shouldDirty: true, shouldValidate: true };
        if (vision === "far") {
            setValue("oeSphericalFar", getValues("odSphericalFar"), opts);
            setValue("oeCylindricalFar", getValues("odCylindricalFar"), opts);
            setValue("oeAxisFar", getValues("odAxisFar"), opts);
            setValue("oeDnpFar", getValues("odDnpFar"), opts);
            setValue("oePellicleFar", getValues("odPellicleFar"), opts);
        } else {
            setValue("oeSphericalNear", getValues("odSphericalNear"), opts);
            setValue("oeCylindricalNear", getValues("odCylindricalNear"), opts);
            setValue("oeAxisNear", getValues("odAxisNear"), opts);
            setValue("oeDnpNear", getValues("odDnpNear"), opts);
            setValue("oePellicleNear", getValues("odPellicleNear"), opts);
            if (showAddition) {
                setValue("additionLeft", getValues("additionRight"), opts);
            }
        }
    };

    return (
        <form onSubmit={handleFormSubmit}>
            <Stack spacing={3}>
                {/* 1. Dados Gerais da Receita */}
                <Box>
                    <SectionTitle>Dados da receita</SectionTitle>
                    <Grid container spacing={1.5}>
                        <Grid size={{ xs: 12, sm: 5 }}>
                            <TextField
                                fullWidth
                                inputRef={inputRef}
                                size="small"
                                label="Nome do médico"
                                {...register("doctorName", {
                                    validate: validation.validateDoctorName,
                                })}
                                error={!!formState.errors.doctorName}
                                helperText={formState.errors.doctorName?.message}
                            />
                        </Grid>

                        <Grid size={{ xs: 6, sm: 3.5 }}>
                            <TextField
                                fullWidth
                                size="small"
                                label="CRM"
                                {...register("crm", {
                                    validate: validation.validateCRM,
                                })}
                                error={!!formState.errors.crm}
                                helperText={formState.errors.crm?.message}
                            />
                        </Grid>

                        <Grid size={{ xs: 6, sm: 3.5 }}>
                            <TextField
                                fullWidth
                                size="small"
                                type="date"
                                label="Data da Receita *"
                                InputLabelProps={{ shrink: true }}
                                {...register("prescriptionDate", {
                                    required: "Data da receita é obrigatória",
                                    validate: validation.validatePrescriptionDate,
                                })}
                                error={!!formState.errors.prescriptionDate}
                                helperText={formState.errors.prescriptionDate?.message}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: isMonofocal ? 4 : 5 }}>
                            <Controller
                                name="lensType"
                                control={control}
                                defaultValue=""
                                rules={{
                                    validate: validation.validateLensType,
                                }}
                                render={({ field, fieldState }) => (
                                    <TextField
                                        {...field}
                                        select
                                        fullWidth
                                        size="small"
                                        label="Tipo de Lente *"
                                        value={field.value || ""}
                                        onChange={(e) => field.onChange(e.target.value)}
                                        error={!!fieldState.error}
                                        helperText={fieldState.error?.message}
                                    >
                                        <MenuItem value="">Selecione...</MenuItem>
                                        <MenuItem value="monofocal">Monofocal</MenuItem>
                                        <MenuItem value="bifocal">Bifocal</MenuItem>
                                        <MenuItem value="multifocal">Multifocal</MenuItem>
                                        <MenuItem value="ocupacional">Ocupacional</MenuItem>
                                    </TextField>
                                )}
                            />
                        </Grid>

                        {isMonofocal && (
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Controller
                                    name="monofocalVisionType"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            select
                                            fullWidth
                                            size="small"
                                            label="Tipo de Grau"
                                            value={field.value || "far"}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        >
                                            <MenuItem value="far">Grau de Longe</MenuItem>
                                            <MenuItem value="near">Grau de Perto</MenuItem>
                                        </TextField>
                                    )}
                                />
                            </Grid>
                        )}

                        <Grid size={{ xs: 12, sm: isMonofocal ? 4 : 7 }}>
                            <TextField
                                fullWidth
                                size="small"
                                label="Armação e Ref."
                                {...register("frameAndRef")}
                                error={!!formState.errors.frameAndRef}
                                helperText={formState.errors.frameAndRef?.message}
                            />
                        </Grid>
                    </Grid>
                </Box>

                <Divider />

                {/* 2. Medidas Oftalmológicas (Matriz OD x OE) */}
                {showNearVision ? (
                    <Stack spacing={2.5}>
                        {/* Bloco Grau de Longe */}
                        <VisionBlock
                            title="Grau de Longe"
                            onCopyOdToOe={() => handleCopyOdToOe("far")}
                        >
                            <PrescriptionEyeFields
                                eye="od"
                                vision="far"
                                isAutoNearLens={isAutoNearLens}
                                showAddition={showAddition}
                                showPellicle={showPellicle}
                            />
                            <PrescriptionEyeFields
                                eye="oe"
                                vision="far"
                                isAutoNearLens={isAutoNearLens}
                                showAddition={showAddition}
                                showPellicle={showPellicle}
                            />
                        </VisionBlock>

                        {/* Bloco Grau de Perto */}
                        <VisionBlock
                            title="Grau de Perto"
                            badge={isAutoNearLens ? "Cálculo automático via Adição" : undefined}
                            onCopyOdToOe={() => handleCopyOdToOe("near")}
                        >
                            <PrescriptionEyeFields
                                eye="od"
                                vision="near"
                                isAutoNearLens={isAutoNearLens}
                                showAddition={showAddition}
                                showPellicle={showPellicle}
                            />
                            <PrescriptionEyeFields
                                eye="oe"
                                vision="near"
                                isAutoNearLens={isAutoNearLens}
                                showAddition={showAddition}
                                showPellicle={showPellicle}
                            />
                        </VisionBlock>
                    </Stack>
                ) : (
                    <VisionBlock
                        title={
                            monofocalVisionType === "near"
                                ? "Grau de Perto (Monofocal)"
                                : "Grau de Longe (Monofocal)"
                        }
                        onCopyOdToOe={() =>
                            handleCopyOdToOe(monofocalVisionType === "near" ? "near" : "far")
                        }
                    >
                        <PrescriptionEyeFields
                            eye="od"
                            vision={monofocalVisionType === "near" ? "near" : "far"}
                            isAutoNearLens={isAutoNearLens}
                            showAddition={showAddition}
                            showPellicle={showPellicle}
                        />
                        <PrescriptionEyeFields
                            eye="oe"
                            vision={monofocalVisionType === "near" ? "near" : "far"}
                            isAutoNearLens={isAutoNearLens}
                            showAddition={showAddition}
                            showPellicle={showPellicle}
                        />
                    </VisionBlock>
                )}

                <Divider />

                {/* 3. Centro Óptico e Observações */}
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            sx={{
                                p: 2,
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                height: "100%",
                            }}
                        >
                            <SectionTitle sx={{ mb: 0.25 }}>Centro Óptico (Altura)</SectionTitle>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                                mb={1.5}
                            >
                                Altura para posicionamento das lentes (mm)
                            </Typography>

                            <Grid container spacing={1.5}>
                                <Grid size={6}>
                                    <Controller
                                        name="opticalCenterRight"
                                        control={control}
                                        rules={{ validate: validation.validateOpticalCenter }}
                                        render={({ field, fieldState }) => (
                                            <OpticalCenterInput
                                                label="OD (Direito)"
                                                size="small"
                                                fullWidth
                                                value={field.value ?? ""}
                                                onChange={field.onChange}
                                                helperText={fieldState.error?.message}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid size={6}>
                                    <Controller
                                        name="opticalCenterLeft"
                                        control={control}
                                        rules={{ validate: validation.validateOpticalCenter }}
                                        render={({ field, fieldState }) => (
                                            <OpticalCenterInput
                                                label="OE (Esquerdo)"
                                                size="small"
                                                fullWidth
                                                value={field.value ?? ""}
                                                onChange={field.onChange}
                                                helperText={fieldState.error?.message}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            sx={{
                                p: 2,
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                height: "100%",
                            }}
                        >
                            <SectionTitle sx={{ mb: 1.5 }}>Observações</SectionTitle>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Ex: Antirreflexo, filtro azul, observações do laboratório..."
                                multiline
                                rows={2}
                                {...register("notes", {
                                    validate: validation.validateNotes,
                                })}
                                error={!!formState.errors.notes}
                                helperText={formState.errors.notes?.message}
                            />
                        </Box>
                    </Grid>
                </Grid>
            </Stack>

            <DialogActions sx={{ mt: 3, px: 0, pb: 0, gap: 1, justifyContent: "flex-end" }}>
                <Button onClick={onClose} variant="outlined" disabled={creating || updating}>
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={creating || updating}
                    startIcon={
                        creating || updating ? (
                            <CircularProgress size={16} color="inherit" />
                        ) : undefined
                    }
                >
                    {isCreate
                        ? creating
                            ? "Salvando..."
                            : "Criar receita"
                        : updating
                            ? "Salvando..."
                            : "Salvar alterações"}
                </Button>
            </DialogActions>
        </form>
    );
}

// ==============================
// Subcomponentes auxiliares
// ==============================
function SectionTitle({
    children,
    sx,
}: {
    children: React.ReactNode;
    sx?: object;
}) {
    return (
        <Typography
            variant="caption"
            fontWeight={600}
            color="text.secondary"
            sx={{
                textTransform: "uppercase",
                letterSpacing: 0.5,
                display: "block",
                mb: 1,
                ...sx,
            }}
        >
            {children}
        </Typography>
    );
}

function VisionBlock({
    title,
    badge,
    onCopyOdToOe,
    children,
}: {
    title: string;
    badge?: string;
    onCopyOdToOe: () => void;
    children: React.ReactNode;
}) {
    return (
        <Box
            sx={{
                p: 2,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={1}
                mb={1.5}
            >
                <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="subtitle2" fontWeight={700}>
                        {title}
                    </Typography>
                    {badge && (
                        <Chip
                            label={badge}
                            size="small"
                            color="primary"
                            variant="outlined"
                            sx={{ height: 22, fontSize: "0.7rem" }}
                        />
                    )}
                </Stack>

                <Tooltip title="Replicar os valores do Olho Direito para o Olho Esquerdo">
                    <Button
                        size="small"
                        variant="text"
                        startIcon={<Copy size={13} />}
                        onClick={onCopyOdToOe}
                        sx={{ py: 0.25, px: 1, fontSize: "0.75rem" }}
                    >
                        Copiar OD → OE
                    </Button>
                </Tooltip>
            </Stack>

            <Stack spacing={1.5}>{children}</Stack>
        </Box>
    );
}