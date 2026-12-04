import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Paper,
    Typography,
    Box,
    Stack,
    Divider,
    Grid,
} from "@mui/material";
import { Assignment, ExpandMore } from "@mui/icons-material";
import EmptyState from "./EmptyState";
import type { Protocol } from "../../types/salesTypes";
import type { Prescription } from "@/modules/clients/types/prescriptionTypes";

interface ProtocolAccordionProps {
    protocol: Protocol | null;
    prescription: Prescription | null;
    expanded: boolean;
    onChange: (isExpanded: boolean) => void;
}

export default function ProtocolAccordion({
    protocol,
    prescription,
    expanded,
    onChange,
}: ProtocolAccordionProps) {
    const hasProtocol = Boolean(
        protocol && (protocol.book || protocol.page || protocol.os)
    );
    const hasPrescription = Boolean(prescription);

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                overflow: "hidden",
            }}
        >
            <Accordion
                disableGutters
                elevation={0}
                expanded={expanded}
                onChange={(_event, isExpanded) => onChange(isExpanded)}
            >
                <AccordionSummary expandIcon={<ExpandMore />}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                        <Assignment fontSize="small" color="action" />
                        <Typography variant="subtitle1" fontWeight={600}>
                            Protocolo e Prescrição
                        </Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ p: 0, borderTop: "1px solid", borderColor: "divider" }}>
                    {!hasProtocol && !hasPrescription ? (
                        <EmptyState
                            icon={<Assignment />}
                            title="Nenhum protocolo ou prescrição"
                            description="Esta venda não possui dados ópticos vinculados."
                        />
                    ) : (
                        <Stack divider={<Divider />}>
                            {/* 1. Protocolo */}
                            {hasProtocol && protocol && (
                                <Box sx={{ p: 2.5 }}>
                                    <SectionTitle>Protocolo</SectionTitle>
                                    <Grid container spacing={1.5}>
                                        {protocol.book && (
                                            <Grid size={{ xs: 4 }}>
                                                <MetricBox label="Livro" value={protocol.book} />
                                            </Grid>
                                        )}
                                        {protocol.page && (
                                            <Grid size={{ xs: 4 }}>
                                                <MetricBox label="Página" value={protocol.page} />
                                            </Grid>
                                        )}
                                        {protocol.os && (
                                            <Grid size={{ xs: 4 }}>
                                                <MetricBox
                                                    label="Ordem de Serviço"
                                                    value={protocol.os}
                                                    highlight
                                                />
                                            </Grid>
                                        )}
                                    </Grid>
                                </Box>
                            )}

                            {/* 2. Prescrição Médica */}
                            {hasPrescription && prescription && (
                                <Box sx={{ p: 2.5 }}>
                                    <SectionTitle>Prescrição Médica</SectionTitle>

                                    <Stack spacing={2}>
                                        {/* Médico / CRM (se houver) */}
                                        {(prescription.doctorName || prescription.crm) && (
                                            <Box
                                                sx={{
                                                    p: 1.5,
                                                    borderRadius: 1.5,
                                                    bgcolor: "action.hover",
                                                    display: "flex",
                                                    gap: 4,
                                                    flexWrap: "wrap",
                                                }}
                                            >
                                                {prescription.doctorName && (
                                                    <DetailItem
                                                        label="Médico"
                                                        value={prescription.doctorName}
                                                    />
                                                )}
                                                {prescription.crm && (
                                                    <DetailItem
                                                        label="CRM"
                                                        value={prescription.crm}
                                                    />
                                                )}
                                            </Box>
                                        )}

                                        {/* Olho Direito (OD) e Olho Esquerdo (OE) lado a lado */}
                                        <Grid container spacing={1.5}>
                                            <EyeCard
                                                title="Olho Direito (OD)"
                                                data={prescription}
                                                eyePrefix="od"
                                            />
                                            <EyeCard
                                                title="Olho Esquerdo (OE)"
                                                data={prescription}
                                                eyePrefix="oe"
                                            />
                                        </Grid>
                                    </Stack>
                                </Box>
                            )}
                        </Stack>
                    )}
                </AccordionDetails>
            </Accordion>
        </Paper>
    );
}

// ==========================
// 🔹 Subcomponentes auxiliares
// ==========================
function EyeCard({
    title,
    data,
    eyePrefix,
}: {
    title: string;
    data: Prescription;
    eyePrefix: "od" | "oe";
}) {
    const fields = [
        { key: `${eyePrefix}Spherical`, label: "Esférico" },
        { key: `${eyePrefix}Cylindrical`, label: "Cilíndrico" },
        { key: `${eyePrefix}Axis`, label: "Eixo" },
        { key: `${eyePrefix}Dnp`, label: "DNP" },
        ...(eyePrefix === "od"
            ? [
                { key: "additionRight", label: "Adição" },
                { key: "opticalCenterRight", label: "Centro Óptico" },
            ]
            : [
                { key: "additionLeft", label: "Adição" },
                { key: "opticalCenterLeft", label: "Centro Óptico" },
            ]),
    ];

    const validFields = fields.filter((f) => {
        const val = data[f.key as keyof Prescription];
        return val !== null && val !== undefined && val !== "";
    });

    if (validFields.length === 0) return null;

    return (
        <Grid size={{ xs: 12, sm: 6 }}>
            <Box
                sx={{
                    p: 1.75,
                    borderRadius: 1.5,
                    bgcolor: "action.hover",
                    height: "100%",
                }}
            >
                <Typography
                    variant="subtitle2"
                    fontWeight={600}
                    color="primary.main"
                    sx={{ mb: 1.25 }}
                >
                    {title}
                </Typography>

                <Stack
                    spacing={0.75}
                    divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                >
                    {validFields.map(({ key, label }) => (
                        <Box
                            key={key}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <Typography variant="body2" color="text.secondary">
                                {label}
                            </Typography>
                            <Typography variant="body2" fontWeight={600}>
                                {String(data[key as keyof Prescription])}
                            </Typography>
                        </Box>
                    ))}
                </Stack>
            </Box>
        </Grid>
    );
}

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

function MetricBox({
    label,
    value,
    highlight = false,
}: {
    label: string;
    value: string | number;
    highlight?: boolean;
}) {
    return (
        <Box
            sx={{
                p: 1.25,
                borderRadius: 1.5,
                bgcolor: highlight ? "primary.50" : "action.hover",
                border: "1px solid",
                borderColor: highlight ? "primary.200" : "transparent",
            }}
        >
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography
                variant="subtitle2"
                fontWeight={600}
                color={highlight ? "primary.main" : "text.primary"}
            >
                {value}
            </Typography>
        </Box>
    );
}

function DetailItem({ label, value }: { label: string; value: string }) {
    return (
        <Box>
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
                {value}
            </Typography>
        </Box>
    );
}