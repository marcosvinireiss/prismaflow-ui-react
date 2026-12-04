import { Box, Typography, Divider, Stack, Grid } from "@mui/material";
import dayjs from "dayjs";
import type { Prescription } from "@/modules/clients/types/prescriptionTypes";

interface PrescriptionPreviewProps {
    prescription: Prescription;
}

type EyeRow = {
    label: string;
    od: string | null | undefined;
    oe: string | null | undefined;
};

const formatVal = (v?: string | null) => v?.trim() || "—";

function EyeTable({ title, rows }: { title: string; rows: EyeRow[] }) {
    const hasAnyValue = rows.some((r) => r.od?.trim() || r.oe?.trim());
    if (!hasAnyValue) return null;

    return (
        <Box
            sx={{
                p: 1.5,
                borderRadius: 1.5,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Typography
                variant="caption"
                fontWeight={700}
                color="text.secondary"
                sx={{
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    display: "block",
                    mb: 1,
                }}
            >
                {title}
            </Typography>

            {/* Cabeçalho OD / OE */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr 1fr 1fr",
                    pb: 0.5,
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

            {/* Linhas de graus */}
            <Stack divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}>
                {rows.map((row) => (
                    <Box
                        key={row.label}
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "1.2fr 1fr 1fr",
                            py: 0.5,
                            alignItems: "center",
                        }}
                    >
                        <Typography variant="caption" color="text.secondary">
                            {row.label}
                        </Typography>
                        <Typography
                            variant="caption"
                            fontWeight={600}
                            textAlign="center"
                            sx={{ fontVariantNumeric: "tabular-nums" }}
                        >
                            {formatVal(row.od)}
                        </Typography>
                        <Typography
                            variant="caption"
                            fontWeight={600}
                            textAlign="center"
                            sx={{ fontVariantNumeric: "tabular-nums" }}
                        >
                            {formatVal(row.oe)}
                        </Typography>
                    </Box>
                ))}
            </Stack>
        </Box>
    );
}

export default function PrescriptionPreview({ prescription: p }: PrescriptionPreviewProps) {
    const farRows: EyeRow[] = [
        { label: "Esférico", od: p.odSphericalFar, oe: p.oeSphericalFar },
        { label: "Cilíndrico", od: p.odCylindricalFar, oe: p.oeCylindricalFar },
        { label: "Eixo", od: p.odAxisFar, oe: p.oeAxisFar },
        { label: "DNP", od: p.odDnpFar, oe: p.oeDnpFar },
        { label: "Película", od: p.odPellicleFar, oe: p.oePellicleFar },
    ];

    const nearRows: EyeRow[] = [
        { label: "Esférico", od: p.odSphericalNear, oe: p.oeSphericalNear },
        { label: "Cilíndrico", od: p.odCylindricalNear, oe: p.oeCylindricalNear },
        { label: "Eixo", od: p.odAxisNear, oe: p.oeAxisNear },
        { label: "DNP", od: p.odDnpNear, oe: p.oeDnpNear },
        { label: "Película", od: p.odPellicleNear, oe: p.oePellicleNear },
    ];

    const hasExtras = Boolean(
        p.additionRight || p.additionLeft || p.lensType || p.frameAndRef || p.notes
    );

    return (
        <Stack spacing={1.5}>
            {/* Cabeçalho */}
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box>
                    <Typography variant="body2" fontWeight={600}>
                        {p.doctorName || "Médico não informado"}
                    </Typography>
                    {p.crm && (
                        <Typography variant="caption" color="text.secondary">
                            CRM: {p.crm}
                        </Typography>
                    )}
                </Box>
                <Typography variant="caption" color="text.secondary">
                    {dayjs(p.prescriptionDate).format("DD/MM/YYYY")}
                </Typography>
            </Stack>

            {/* Tabelas Longe e Perto (só aparecem se tiverem dados) */}
            <EyeTable title="Longe" rows={farRows} />
            <EyeTable title="Perto" rows={nearRows} />

            {/* Informações Complementares */}
            {hasExtras && (
                <Box
                    sx={{
                        p: 1.5,
                        borderRadius: 1.5,
                        bgcolor: "background.paper",
                        border: "1px solid",
                        borderColor: "divider",
                    }}
                >
                    <Grid container spacing={1}>
                        {p.additionRight && (
                            <Grid size={6}>
                                <MetaItem label="Adição OD" value={p.additionRight} />
                            </Grid>
                        )}
                        {p.additionLeft && (
                            <Grid size={6}>
                                <MetaItem label="Adição OE" value={p.additionLeft} />
                            </Grid>
                        )}
                        {p.lensType && (
                            <Grid size={12}>
                                <MetaItem label="Tipo de lente" value={p.lensType} />
                            </Grid>
                        )}
                        {p.frameAndRef && (
                            <Grid size={12}>
                                <MetaItem label="Armação / Ref." value={p.frameAndRef} />
                            </Grid>
                        )}
                        {p.notes && (
                            <Grid size={12}>
                                <MetaItem label="Observações" value={p.notes} />
                            </Grid>
                        )}
                    </Grid>
                </Box>
            )}
        </Stack>
    );
}

function MetaItem({ label, value }: { label: string; value: string }) {
    return (
        <Box>
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography variant="caption" fontWeight={600}>
                {value}
            </Typography>
        </Box>
    );
}