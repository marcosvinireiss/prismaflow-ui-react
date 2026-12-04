import { Alert, Box, Divider, Grid, Stack, Typography } from "@mui/material";
import type { Client } from "../../types/clientTypes";
import { GenderLabels, type Gender } from "../../types/clientTypes";
import formatDateBR from "@/utils/format-date";

export default function ClientView({ client }: { client: Client }) {
    const phones = [client.phone01, client.phone02, client.phone03].filter(Boolean);
    const references = [client.reference01, client.reference02, client.reference03].filter(Boolean);

    const hasPersonal = Boolean(
        client.cpf ||
        client.rg ||
        client.bornDate ||
        client.gender ||
        client.fatherName ||
        client.motherName ||
        client.spouse
    );

    const hasContact = Boolean(client.email || phones.length > 0);

    const hasAddress = Boolean(
        client.street ||
        client.number ||
        client.neighborhood ||
        client.complement ||
        client.city ||
        client.uf ||
        client.cep
    );

    const hasProfessional = Boolean(client.company || client.occupation);

    // Monta endereço formatado em 2 linhas limpas
    const streetLine = [client.street, client.number, client.complement]
        .filter(Boolean)
        .join(", ");
    const cityLine = [
        client.neighborhood,
        [client.city, client.uf].filter(Boolean).join(" - "),
        client.cep ? `CEP: ${client.cep}` : null,
    ]
        .filter(Boolean)
        .join(" • ");

    return (
        <Stack spacing={2.5}>
            {/* 1. Identificação Principal */}
            <Box>
                <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
                    {client.name}
                </Typography>
                {client.nickname && (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                        Apelido: {client.nickname}
                    </Typography>
                )}
            </Box>

            {/* Alerta sutil apenas se estiver negativado */}
            {client.isBlacklisted && (
                <Alert severity="error" sx={{ py: 0.5 }}>
                    Cliente marcado como <strong>negativado</strong>.
                </Alert>
            )}

            {/* 2. Contato (Destaque rápido em cards se houver telefone/email) */}
            {hasContact && (
                <Box>
                    <SectionTitle>Contato</SectionTitle>
                    <Grid container spacing={1}>
                        {phones.map((phone, idx) => (
                            <Grid size={{ xs: 12, sm: phones.length > 1 ? 6 : 12 }} key={idx}>
                                <InfoCard
                                    label={idx === 0 ? "Telefone principal" : `Telefone ${idx + 1}`}
                                    value={phone!}
                                    highlight={idx === 0}
                                />
                            </Grid>
                        ))}
                        {client.email && (
                            <Grid size={12}>
                                <InfoCard label="E-mail" value={client.email} />
                            </Grid>
                        )}
                    </Grid>
                </Box>
            )}

            {/* 3. Dados Pessoais */}
            {hasPersonal && (
                <Box>
                    <SectionTitle>Dados pessoais</SectionTitle>
                    <Stack
                        spacing={1}
                        divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                    >
                        <Row label="CPF" value={client.cpf} />
                        <Row label="RG" value={client.rg} />
                        <Row
                            label="Data de nascimento"
                            value={client.bornDate ? formatDateBR(client.bornDate) : null}
                        />
                        <Row
                            label="Gênero"
                            value={
                                client.gender
                                    ? GenderLabels[client.gender as Gender]
                                    : null
                            }
                        />
                        <Row label="Pai" value={client.fatherName} />
                        <Row label="Mãe" value={client.motherName} />
                        <Row label="Cônjuge" value={client.spouse} />
                    </Stack>
                </Box>
            )}

            {/* 4. Endereço */}
            {hasAddress && (
                <Box>
                    <SectionTitle>Endereço</SectionTitle>
                    <Box
                        sx={{
                            p: 1.5,
                            borderRadius: 1.5,
                            bgcolor: "action.hover",
                        }}
                    >
                        {streetLine && (
                            <Typography variant="body2" fontWeight={500}>
                                {streetLine}
                            </Typography>
                        )}
                        {cityLine && (
                            <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.25 }}>
                                {cityLine}
                            </Typography>
                        )}
                    </Box>
                </Box>
            )}

            {/* 5. Profissional */}
            {hasProfessional && (
                <Box>
                    <SectionTitle>Profissional</SectionTitle>
                    <Stack
                        spacing={1}
                        divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                    >
                        <Row label="Empresa" value={client.company} />
                        <Row label="Ocupação" value={client.occupation} />
                    </Stack>
                </Box>
            )}

            {/* 6. Referências */}
            {references.length > 0 && (
                <Box>
                    <SectionTitle>Referências</SectionTitle>
                    <Stack
                        spacing={1}
                        divider={<Divider flexItem sx={{ borderStyle: "dashed" }} />}
                    >
                        {references.map((ref, idx) => (
                            <Row key={idx} label={`Referência ${idx + 1}`} value={ref} />
                        ))}
                    </Stack>
                </Box>
            )}

            {/* 7. Observações */}
            {client.obs && (
                <Box>
                    <SectionTitle>Observações</SectionTitle>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            p: 1.5,
                            borderRadius: 1.5,
                            bgcolor: "action.hover",
                            whiteSpace: "pre-line",
                        }}
                    >
                        {client.obs}
                    </Typography>
                </Box>
            )}
        </Stack>
    );
}

// ==========================
// 🔹 Subcomponentes auxiliares
// ==========================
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

function InfoCard({
    label,
    value,
    highlight = false,
}: {
    label: string;
    value: string;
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
                variant="body2"
                fontWeight={600}
                color={highlight ? "primary.main" : "text.primary"}
            >
                {value}
            </Typography>
        </Box>
    );
}

function Row({
    label,
    value,
}: {
    label: string;
    value: string | number | null | undefined;
}) {
    if (!value && value !== 0) return null;

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
            }}
        >
            <Typography variant="body2" color="text.secondary">
                {label}
            </Typography>
            <Typography variant="body2" fontWeight={500} textAlign="right">
                {value}
            </Typography>
        </Box>
    );
}