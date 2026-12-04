import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Container,
    Grid,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import {
    ArrowRight,
    Award,
    CheckCircle2,
    MessageCircle,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    buildWhatsAppUrl,
    FOUNDERS_TOTAL_SLOTS,
    LAUNCH_YEAR,
    submitFounderLead,
} from "../services/leadService";
import type {
    FounderLeadPayload,
    LeadSubmissionResult,
} from "../types/landingTypes";

function formatBrazilianPhone(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const FOUNDER_BENEFITS = [
    "Mensalidade vitalícia com desconto exclusivo garantido em contrato",
    "Prioridade máxima na implantação e importação assistida dos seus dados",
    "Acesso direto aos criadores para sugerir melhorias e recursos",
    "Sem fidelidade ou multa de cancelamento",
];

export default function FoundersOfferFormSection() {
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState<LeadSubmissionResult | null>(null);

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FounderLeadPayload>({
        defaultValues: {
            ownerName: "",
            opticalStoreName: "",
            whatsapp: "",
            storesCount: "1",
        },
    });

    const onSubmit = async (data: FounderLeadPayload) => {
        setSubmitting(true);
        try {
            const response = await submitFounderLead(data);
            setResult(response);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box
            id="cadastro"
            component="section"
            sx={(theme) => ({
                py: { xs: 8, md: 11 },
                borderTop: "1px solid",
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                backgroundImage:
                    theme.palette.mode === "dark"
                        ? "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1), transparent 60%)"
                        : "radial-gradient(circle at 20% 50%, rgba(37, 99, 235, 0.06), transparent 60%)",
            })}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                    {/* Coluna Esquerda: Gatilho de Escassez + Benefícios */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={2.5} alignItems="flex-start">
                            <Chip
                                icon={<Award size={14} />}
                                label={`Programa Óticas Fundadoras • ${LAUNCH_YEAR}`}
                                size="small"
                                sx={{
                                    bgcolor: "primary.50",
                                    color: "primary.main",
                                    border: "1px solid",
                                    borderColor: "primary.200",
                                    fontWeight: 600,
                                    "& .MuiChip-icon": { color: "primary.main" },
                                }}
                            />

                            <Typography
                                variant="h2"
                                sx={{
                                    fontSize: { xs: "1.75rem", md: "2.25rem" },
                                    fontWeight: 800,
                                    lineHeight: 1.2,
                                    letterSpacing: "-0.02em",
                                }}
                            >
                                Garanta uma das{" "}
                                <Box component="span" sx={{ color: "primary.main" }}>
                                    {FOUNDERS_TOTAL_SLOTS} vagas fundadoras
                                </Box>{" "}
                                com mensalidade vitalícia com desconto
                            </Typography>

                            <Typography variant="body1" color="text.secondary" lineHeight={1.65}>
                                Estamos preparando o lançamento oficial do PrismaFlow para{" "}
                                <strong>{LAUNCH_YEAR}</strong>. As primeiras{" "}
                                <strong>{FOUNDERS_TOTAL_SLOTS} óticas</strong> que entrarem na
                                lista VIP terão condição especial congelada para sempre e
                                acompanhamento próximo na virada de sistema.
                            </Typography>

                            <Stack spacing={1.5} pt={0.5}>
                                {FOUNDER_BENEFITS.map((benefit) => (
                                    <Stack
                                        key={benefit}
                                        direction="row"
                                        spacing={1.25}
                                        alignItems="flex-start"
                                    >
                                        <Box
                                            sx={{
                                                mt: 0.2,
                                                color: "primary.main",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <CheckCircle2 size={18} strokeWidth={2.2} />
                                        </Box>
                                        <Typography variant="body2" fontWeight={500}>
                                            {benefit}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>

                            <Box pt={1}>
                                <Button
                                    component="a"
                                    href={buildWhatsAppUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="text"
                                    size="small"
                                    startIcon={<MessageCircle size={16} />}
                                    sx={{ fontWeight: 600, px: 0 }}
                                >
                                    Prefere tirar dúvidas antes? Chame direto no WhatsApp
                                </Button>
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Coluna Direita: Card de Cadastro / Confirmação */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={(theme) => ({
                                p: { xs: 3, sm: 4 },
                                borderRadius: 3,
                                border: "1.5px solid",
                                borderColor: result ? "success.main" : "primary.200",
                                bgcolor: "background.default",
                                boxShadow:
                                    theme.palette.mode === "dark"
                                        ? "0 20px 40px rgba(0, 0, 0, 0.4)"
                                        : "0 16px 36px rgba(15, 23, 42, 0.06)",
                            })}
                        >
                            {result ? (
                                <Stack spacing={2.5} textAlign="center" py={2}>
                                    <Box
                                        sx={{
                                            width: 52,
                                            height: 52,
                                            borderRadius: "50%",
                                            bgcolor: "success.50",
                                            color: "success.main",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            mx: "auto",
                                        }}
                                    >
                                        <CheckCircle2 size={28} />
                                    </Box>

                                    <Box>
                                        <Typography variant="h6" fontWeight={700}>
                                            Cadastro recebido com sucesso!
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mt: 0.75, lineHeight: 1.6 }}
                                        >
                                            Sua ótica já está na fila de prioridade para as{" "}
                                            <strong>{FOUNDERS_TOTAL_SLOTS} vagas fundadoras</strong>.
                                            Para agilizar seu atendimento, clique abaixo e fale
                                            conosco agora no WhatsApp:
                                        </Typography>
                                    </Box>

                                    <Button
                                        component="a"
                                        href={result.whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variant="contained"
                                        color="success"
                                        size="large"
                                        fullWidth
                                        startIcon={<MessageCircle size={18} />}
                                        sx={{ py: 1.3, fontWeight: 700 }}
                                    >
                                        Continuar no WhatsApp
                                    </Button>

                                    <Button
                                        size="small"
                                        variant="text"
                                        onClick={() => setResult(null)}
                                        sx={{ color: "text.secondary" }}
                                    >
                                        Cadastrar outra ótica
                                    </Button>
                                </Stack>
                            ) : (
                                <>
                                    <Stack spacing={0.75} mb={3}>
                                        <Stack direction="row" alignItems="center" spacing={0.75}>
                                            <Sparkles size={16} color="#2563eb" />
                                            <Typography
                                                variant="caption"
                                                fontWeight={700}
                                                color="primary.main"
                                                sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                                            >
                                                Lista VIP de Pré-Lançamento
                                            </Typography>
                                        </Stack>
                                        <Typography variant="h5" fontWeight={700}>
                                            Reserve sua vaga sem compromisso
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Preencha os dados abaixo e entraremos em contato pelo
                                            WhatsApp.
                                        </Typography>
                                    </Stack>

                                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                                        <Stack spacing={2}>
                                            <Controller
                                                name="ownerName"
                                                control={control}
                                                rules={{
                                                    required: "Informe seu nome",
                                                    minLength: {
                                                        value: 3,
                                                        message: "Digite pelo menos 3 caracteres",
                                                    },
                                                }}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        fullWidth
                                                        size="small"
                                                        label="Seu nome *"
                                                        placeholder="Ex: Marcos Vinícius"
                                                        error={!!errors.ownerName}
                                                        helperText={errors.ownerName?.message}
                                                        sx={{ bgcolor: "background.paper" }}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="opticalStoreName"
                                                control={control}
                                                rules={{
                                                    required: "Informe o nome da sua ótica",
                                                    minLength: {
                                                        value: 2,
                                                        message: "Digite o nome da ótica",
                                                    },
                                                }}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        fullWidth
                                                        size="small"
                                                        label="Nome da ótica *"
                                                        placeholder="Ex: Ótica Visão Clara"
                                                        error={!!errors.opticalStoreName}
                                                        helperText={errors.opticalStoreName?.message}
                                                        sx={{ bgcolor: "background.paper" }}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="whatsapp"
                                                control={control}
                                                rules={{
                                                    required: "Informe seu WhatsApp",
                                                    validate: (val) =>
                                                        val.replace(/\D/g, "").length >= 10 ||
                                                        "Digite um WhatsApp válido com DDD",
                                                }}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        fullWidth
                                                        size="small"
                                                        label="WhatsApp com DDD *"
                                                        placeholder="(98) 99999-9999"
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                formatBrazilianPhone(e.target.value)
                                                            )
                                                        }
                                                        inputProps={{ inputMode: "tel" }}
                                                        error={!!errors.whatsapp}
                                                        helperText={errors.whatsapp?.message}
                                                        sx={{ bgcolor: "background.paper" }}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="storesCount"
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        select
                                                        fullWidth
                                                        size="small"
                                                        label="Quantas lojas sua ótica possui?"
                                                        sx={{ bgcolor: "background.paper" }}
                                                    >
                                                        <MenuItem value="1">1 loja</MenuItem>
                                                        <MenuItem value="2-3">2 a 3 lojas</MenuItem>
                                                        <MenuItem value="4+">4 ou mais lojas</MenuItem>
                                                    </TextField>
                                                )}
                                            />

                                            <Button
                                                type="submit"
                                                variant="contained"
                                                size="large"
                                                fullWidth
                                                disabled={submitting}
                                                endIcon={
                                                    submitting ? (
                                                        <CircularProgress size={17} color="inherit" />
                                                    ) : (
                                                        <ArrowRight size={17} />
                                                    )
                                                }
                                                sx={{ py: 1.3, fontWeight: 700, mt: 0.5 }}
                                            >
                                                {submitting
                                                    ? "Enviando reserva..."
                                                    : "Quero minha vaga fundadora"}
                                            </Button>

                                            <Alert
                                                icon={<ShieldCheck size={16} />}
                                                severity="info"
                                                sx={{
                                                    py: 0.25,
                                                    bgcolor: "transparent",
                                                    color: "text.secondary",
                                                    border: "none",
                                                    px: 0,
                                                    "& .MuiAlert-icon": {
                                                        color: "text.secondary",
                                                        mr: 1,
                                                    },
                                                }}
                                            >
                                                <Typography variant="caption">
                                                    Seus dados estão seguros. Não enviamos spam e
                                                    não cobramos nada nesta etapa.
                                                </Typography>
                                            </Alert>
                                        </Stack>
                                    </form>
                                </>
                            )}
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}