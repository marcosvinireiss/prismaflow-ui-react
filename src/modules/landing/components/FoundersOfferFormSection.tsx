import {
    Alert,
    Autocomplete,
    Box,
    Button,
    Chip,
    CircularProgress,
    Collapse,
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
    MailPlus,
    MessageCircle,
    ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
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

const EMAIL_DOMAINS = [
    "gmail.com",
    "hotmail.com",
    "outlook.com",
    "yahoo.com.br",
    "icloud.com",
];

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
    "Mensalidade vitalícia com desconto exclusivo garantido",
    "Prioridade na implantação e ajuda para organizar seus cadastros",
    "Contato direto com quem desenvolve o sistema para pedir melhorias",
    "Sem fidelidade ou multa de cancelamento",
];

export default function FoundersOfferFormSection() {
    const [submitting, setSubmitting] = useState(false);
    const [showEmailField, setShowEmailField] = useState(false);
    const [result, setResult] = useState<LeadSubmissionResult | null>(null);

    const {
        control,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<FounderLeadPayload>({
        defaultValues: {
            ownerName: "",
            opticalStoreName: "",
            whatsapp: "",
            email: "",
            storesCount: "1",
        },
    });

    const emailValue = watch("email") ?? "";

    const emailOptions = useMemo(() => {
        const trimmed = emailValue.trim();
        if (!trimmed) return [];

        const atIndex = trimmed.indexOf("@");
        if (atIndex === -1) {
            return EMAIL_DOMAINS.map((domain) => `${trimmed}@${domain}`);
        }

        const localPart = trimmed.slice(0, atIndex);
        const typedDomain = trimmed.slice(atIndex + 1).toLowerCase();
        if (!localPart) return [];

        return EMAIL_DOMAINS.filter((domain) =>
            domain.startsWith(typedDomain)
        ).map((domain) => `${localPart}@${domain}`);
    }, [emailValue]);

    const onSubmit = async (data: FounderLeadPayload) => {
        setSubmitting(true);
        try {
            const response = await submitFounderLead(data);
            setResult(response);
        } finally {
            setSubmitting(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setShowEmailField(false);
    };

    return (
        <Box
            id="cadastro"
            component="section"
            sx={(theme) => ({
                py: { xs: 6, sm: 8, md: 11 },
                borderBottom: "1px solid",
                borderColor: "divider",
                backgroundImage:
                    theme.palette.mode === "dark"
                        ? "radial-gradient(circle at 80% 30%, rgba(59, 130, 246, 0.12), transparent 55%)"
                        : "radial-gradient(circle at 80% 30%, rgba(37, 99, 235, 0.06), transparent 55%)",
            })}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                    {/* Coluna Esquerda: Oferta das 15 Vagas Fundadoras */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={2.25} alignItems="flex-start">
                            <Chip
                                icon={<Award size={14} />}
                                label={`Turma Fundadora • Lançamento ${LAUNCH_YEAR}`}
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
                                    fontSize: { xs: "1.65rem", sm: "2rem", md: "2.35rem" },
                                    fontWeight: 800,
                                    lineHeight: 1.18,
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                Apenas as{" "}
                                <Box component="span" sx={{ color: "primary.main" }}>
                                    {FOUNDERS_TOTAL_SLOTS} primeiras óticas
                                </Box>{" "}
                                terão mensalidade vitalícia com desconto.
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ fontSize: { xs: "0.95rem", md: "1rem" }, lineHeight: 1.65 }}
                            >
                                O lançamento oficial acontece em{" "}
                                <strong>{LAUNCH_YEAR}</strong>. Quem entrar agora na lista
                                VIP garante o menor valor mensal congelado para sempre e
                                acompanhamento próximo na implantação da loja.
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
                                        <Typography variant="body2" fontWeight={500} lineHeight={1.55}>
                                            {benefit}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>

                            <Box pt={0.5}>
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
                                    Prefere conversar antes? Chame direto no WhatsApp
                                </Button>
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Coluna Direita: Formulário Mobile-First */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={(theme) => ({
                                p: { xs: 2.5, sm: 3.5, md: 4 },
                                borderRadius: { xs: 2.5, md: 3 },
                                border: "1.5px solid",
                                borderColor: result ? "success.main" : "primary.200",
                                bgcolor: "background.paper",
                                boxShadow:
                                    theme.palette.mode === "dark"
                                        ? "0 20px 40px rgba(0, 0, 0, 0.45)"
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
                                            Reserva registrada!
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mt: 0.75, lineHeight: 1.6 }}
                                        >
                                            Sua ótica já entrou na fila de prioridade para as{" "}
                                            <strong>{FOUNDERS_TOTAL_SLOTS} vagas fundadoras</strong>.
                                            Clique abaixo para abrir o WhatsApp com seus dados e
                                            falar diretamente conosco:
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
                                        sx={{ py: 1.35, fontWeight: 700 }}
                                    >
                                        Continuar no WhatsApp
                                    </Button>

                                    <Button
                                        size="small"
                                        variant="text"
                                        onClick={handleReset}
                                        sx={{ color: "text.secondary" }}
                                    >
                                        Cadastrar outra ótica
                                    </Button>
                                </Stack>
                            ) : (
                                <>
                                    <Stack spacing={0.5} mb={2.5}>
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                            color="primary.main"
                                            sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                                        >
                                            Lista VIP sem compromisso
                                        </Typography>
                                        <Typography variant="h5" fontWeight={800}>
                                            Reserve sua vaga fundadora
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Leva menos de 30 segundos. Entraremos em contato pelo
                                            seu WhatsApp.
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
                                                    >
                                                        <MenuItem value="1">1 loja</MenuItem>
                                                        <MenuItem value="2-3">2 a 3 lojas</MenuItem>
                                                        <MenuItem value="4+">4 ou mais lojas</MenuItem>
                                                    </TextField>
                                                )}
                                            />

                                            {/* Botão discreto para revelar o campo opcional de e-mail */}
                                            {!showEmailField && (
                                                <Box>
                                                    <Button
                                                        type="button"
                                                        size="small"
                                                        variant="text"
                                                        startIcon={<MailPlus size={15} />}
                                                        onClick={() => setShowEmailField(true)}
                                                        sx={{
                                                            px: 0.5,
                                                            color: "text.secondary",
                                                            fontWeight: 500,
                                                            fontSize: "0.82rem",
                                                            "&:hover": { color: "primary.main" },
                                                        }}
                                                    >
                                                        Adicionar meu e-mail (opcional)
                                                    </Button>
                                                </Box>
                                            )}

                                            {/* Input de E-mail Opcional com Autocomplete de Domínios */}
                                            <Collapse in={showEmailField} unmountOnExit>
                                                <Controller
                                                    name="email"
                                                    control={control}
                                                    rules={{
                                                        pattern: {
                                                            value: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                            message: "Digite um e-mail válido",
                                                        },
                                                    }}
                                                    render={({ field }) => (
                                                        <Autocomplete
                                                            freeSolo
                                                            size="small"
                                                            options={emailOptions}
                                                            inputValue={field.value ?? ""}
                                                            onInputChange={(_, newValue) =>
                                                                field.onChange(newValue)
                                                            }
                                                            onChange={(_, newValue) =>
                                                                field.onChange(
                                                                    typeof newValue === "string"
                                                                        ? newValue
                                                                        : ""
                                                                )
                                                            }
                                                            renderInput={(params) => (
                                                                <TextField
                                                                    {...params}
                                                                    fullWidth
                                                                    autoFocus
                                                                    type="email"
                                                                    label="Seu melhor e-mail (opcional)"
                                                                    placeholder="voce@gmail.com"
                                                                    error={!!errors.email}
                                                                    helperText={
                                                                        errors.email?.message ??
                                                                        "Para receber novidades do lançamento em 2027"
                                                                    }
                                                                />
                                                            )}
                                                        />
                                                    )}
                                                />
                                            </Collapse>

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
                                                sx={{ py: 1.35, fontWeight: 700 }}
                                            >
                                                {submitting
                                                    ? "Enviando reserva..."
                                                    : "Quero minha vaga fundadora"}
                                            </Button>

                                            <Alert
                                                icon={<ShieldCheck size={16} />}
                                                severity="info"
                                                sx={{
                                                    py: 0,
                                                    px: 0,
                                                    bgcolor: "transparent",
                                                    color: "text.secondary",
                                                    border: "none",
                                                    "& .MuiAlert-icon": {
                                                        color: "text.secondary",
                                                        mr: 1,
                                                    },
                                                }}
                                            >
                                                <Typography variant="caption">
                                                    Sem cobrança agora. Seus dados são usados
                                                    apenas para reservar sua vaga.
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