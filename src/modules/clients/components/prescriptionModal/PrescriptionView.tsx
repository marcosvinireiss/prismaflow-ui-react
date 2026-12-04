import {
    Stack,
    Button,
    Divider,
    Typography,
    Box,
    Grid,
} from "@mui/material";
import { Pencil, Trash2 } from "lucide-react";
import formatDateBR from "@/utils/format-date";
import type { Prescription } from "../../types/prescriptionTypes";

type PrescriptionViewProps = {
    prescription: Prescription;
    onEdit?: () => void;
    onDelete?: (prescription: Prescription) => void;
};

type EyeRow = {
    label: string;
    od: string | number | null | undefined;
    oe: string | number | null | undefined;
};

const hasValue = (v?: string | number | null) =>
    v !== null && v !== undefined && String(v).trim() !== "";

export default function PrescriptionView({
    prescription,
    onEdit,
    onDelete,
}: PrescriptionViewProps) {
    const farRows: EyeRow[] = [
        { label: "Esférico", od: prescription.odSphericalFar, oe: prescription.oeSphericalFar },
        { label: "Cilíndrico", od: prescription.odCylindricalFar, oe: prescription.oeCylindricalFar },
        { label: "Eixo", od: prescription.odAxisFar, oe: prescription.oeAxisFar },
        { label: "DNP", od: prescription.odDnpFar, oe: prescription.oeDnpFar },
        { label: "Película", od: prescription.odPellicleFar, oe: prescription.oePellicleFar },
    ];

    const nearRows: EyeRow[] = [
        { label: "Esférico", od: prescription.odSphericalNear, oe: prescription.oeSphericalNear },
        { label: "Cilíndrico", od: prescription.odCylindricalNear, oe: prescription.oeCylindricalNear },
        { label: "Eixo", od: prescription.odAxisNear, oe: prescription.oeAxisNear },
        { label: "DNP", od: prescription.odDnpNear, oe: prescription.oeDnpNear },
        { label: "Película", od: prescription.odPellicleNear, oe: prescription.oePellicleNear },
        { label: "Adição", od: prescription.additionRight, oe: prescription.additionLeft },
        { label: "Centro Óptico", od: prescription.opticalCenterRight, oe: prescription.opticalCenterLeft },
    ];

    const hasGeneralInfo = Boolean(
        hasValue(prescription.frameAndRef) ||
        hasValue(prescription.lensType) ||
        hasValue(prescription.notes)
    );

    const formattedDate = formatDateBR(prescription.prescriptionDate);

    return (
        <Stack spacing={2.5}>
            {/* Barra de Ações (padrão EntityDrawer) */}
            {(onEdit || onDelete) && (
                <>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        {onEdit ? (
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<Pencil size={14} />}
                                onClick={onEdit}
                            >
                                Editar
                            </Button>
                        ) : (
                            <Box />
                        )}

                        {onDelete && (
                            <Button
                                size="small"
                                variant="outlined"
                                color="error"
                                startIcon={<Trash2 size={14} />}
                                onClick={() => onDelete(prescription)}
                            >
                                Remover
                            </Button>
                        )}
                    </Stack>

                    <Divider />
                </>
            )}

            {/* Identificação da Receita */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 2,
                }}
            >
                <Box>
                    <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
                        {prescription.doctorName || "Médico não informado"}
                    </Typography>
                    {hasValue(prescription.crm) && (
                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.25 }}>
                            CRM: {prescription.crm}
                        </Typography>
                    )}
                </Box>

                {formattedDate && (
                    <Box textAlign="right">
                        <Typography variant="caption" color="text.secondary" display="block">
                            Data da receita
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                            {formattedDate}
                        </Typography>
                    </Box>
                )}
            </Box>

            {/* Grau de Longe e Perto (OD x OE) */}
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <EyeComparisonCard title="Grau de Longe" rows={farRows} />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <EyeComparisonCard title="Grau de Perto" rows={nearRows} />
                </Grid>
            </Grid>

            {/* Informações Gerais */}
            {hasGeneralInfo && (
                <Box>
                    <SectionTitle>Informações gerais</SectionTitle>
                    <Grid container spacing={1.25}>
                        {hasValue(prescription.frameAndRef) && (
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <InfoCard label="Armação e Ref." value={prescription.frameAndRef} />
                            </Grid>
                        )}
                        {hasValue(prescription.lensType) && (
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <InfoCard label="Tipo de Lente" value={prescription.lensType} />
                            </Grid>
                        )}
                        {hasValue(prescription.notes) && (
                            <Grid size={12}>
                                <InfoCard label="Observações" value={prescription.notes} />
                            </Grid>
                        )}
                    </Grid>
                </Box>
            )}
        </Stack>
    );
}

// ==============================
// Subcomponentes auxiliares
// ==============================
function SectionTitle({ children }: { children: React.ReactNode }) {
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
            }}
        >
            {children}
        </Typography>
    );
}

function EyeComparisonCard({ title, rows }: { title: string; rows: EyeRow[] }) {
    const visibleRows = rows.filter((r) => hasValue(r.od) || hasValue(r.oe));

    return (
        <Box
            sx={{
                p: 2,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                height: "100%",
            }}
        >
            <SectionTitle>{title}</SectionTitle>

            {visibleRows.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: "center" }}>
                    Sem medidas registradas
                </Typography>
            ) : (
                <>
                    {/* Cabeçalho OD / OE */}
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "1.3fr 1fr 1fr",
                            pb: 0.75,
                            borderBottom: "1px solid",
                            borderColor: "divider",
                        }}
                    >
                        <Box />
                        <Typography
                            variant="caption"
                            fontWeight={700}
                            color="primary.main"
                            textAlign="center"
                        >
                            OD
                        </Typography>
                        <Typography
                            variant="caption"
                            fontWeight={700}
                            color="text.primary"
                            textAlign="center"
                        >
                            OE
                        </Typography>
                    </Box>

                    {/* Linhas de medidas */}
                    <Stack divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}>
                        {visibleRows.map((row) => (
                            <Box
                                key={row.label}
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "1.3fr 1fr 1fr",
                                    py: 0.85,
                                    alignItems: "center",
                                }}
                            >
                                <Typography variant="body2" color="text.secondary">
                                    {row.label}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    fontWeight={600}
                                    textAlign="center"
                                    sx={{ fontVariantNumeric: "tabular-nums" }}
                                >
                                    {hasValue(row.od) ? row.od : "—"}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    fontWeight={600}
                                    textAlign="center"
                                    sx={{ fontVariantNumeric: "tabular-nums" }}
                                >
                                    {hasValue(row.oe) ? row.oe : "—"}
                                </Typography>
                            </Box>
                        ))}
                    </Stack>
                </>
            )}
        </Box>
    );
}

function InfoCard({
    label,
    value,
}: {
    label: string;
    value: string | number | null | undefined;
}) {
    if (!hasValue(value)) return null;

    return (
        <Box
            sx={{
                p: 1.5,
                borderRadius: 1.5,
                bgcolor: "action.hover",
            }}
        >
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography variant="body2" fontWeight={500} sx={{ mt: 0.25 }}>
                {value}
            </Typography>
        </Box>
    );
}