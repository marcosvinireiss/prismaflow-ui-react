import {
    Alert,
    Autocomplete,
    Box,
    Button,
    Chip,
    Collapse,
    Container,
    Divider,
    Grid,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import {
    ArrowRight,
    CheckCircle2,
    Lock,
    Mail,
    MessageCircle,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNotification } from "@/context/NotificationContext";
import {
    buildLeadWhatsAppUrl,
    FOUNDERS_REMAINING_SLOTS,
    FOUNDERS_TOTAL_SLOTS,
    LAUNCH_YEAR,
    type LeadPayload,
    submitFounderLead,
    validateBusinessEmail,
} from "../services/leadService";

const EMAIL_DOMAINS = [
    "gmail.com",
    "hotmail.com",
    "outlook.com",
    "yahoo.com.br",
    "icloud.com",
];

const STORES_OPTIONS = [
    "1 loja",
    "2 lojas",
    "3 ou mais lojas",
    "Ainda vou abrir minha ótica",
];

const FOUNDER_BENEFITS = [
    "Desconto vitalício na mensalidade garantido em contrato",
    "Ajuda direta na importação dos clientes e receitas do sistema antigo",
    "Atendimento direto comigo no WhatsApp, sem robô nem fila",
    "Sem fidelidade e sem multa de cancelamento",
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

export default function FoundersOfferFormSection() {
    const { addNotification } = useNotification();
    const formOpenedAtRef = useRef<number>(Date.now());

    const [showEmailField, setShowEmailField] = useState(false);
    const [submittedLead, setSubmittedLead] = useState<LeadPayload | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<LeadPayload>({
        defaultValues: {
            name: "",
            opticalName: "",
            whatsapp: "",
            email: "",
            storesCount: "1 loja",
            website: "",
        },
    });

    const emailValue = watch("email") || "";

    const emailSuggestions = useMemo(() => {
        const trimmed = emailValue.trim();
        if (!trimmed || !trimmed.includes("@")) return [];
        const [prefix, typedDomain = ""] = trimmed.split("@");
        if (!prefix) return [];

        return EMAIL_DOMAINS.filter((domain) =>
            domain.startsWith(typedDomain.toLowerCase())
        ).map((domain) => `${prefix}@${domain}`);
    }, [emailValue]);

    const onSubmit = async (data: LeadPayload) => {
        setSubmitError(null);
        try {
            const payload: LeadPayload = {
                ...data,
                formOpenedAt: formOpenedAtRef.current,
            };

            await submitFounderLead(payload);
            setSubmittedLead(payload);

            addNotification(
                payload.email?.trim()
                    ? "Vaga reservada! Enviamos uma confirmação no seu e-mail e logo te chamo no WhatsApp."
                    : "Vaga reservada! Em breve vou te chamar no WhatsApp.",
                "success"
            );
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Não foi possível concluir seu cadastro agora. Tente novamente ou fale direto no WhatsApp.";
            setSubmitError(message);
            addNotification(message, "error");
        }
    };

    const handleResetForm = () => {
        setSubmittedLead(null);
        setSubmitError(null);
        formOpenedAtRef.current = Date.now();
        reset({
            name: "",
            opticalName: "",
            whatsapp: "",
            email: "",
            storesCount: "1 loja",
            website: "",
        });
    };

    return (
        <Box
            id="cadastro"
            component="section"
            sx={{
                py: { xs: 6, sm: 8, md: 11 },
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "background.default",
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                    {/* Coluna Esquerda: Oferta das 15 Vagas Fundadoras */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={2.5}>
                            <Chip
                                icon={<Sparkles size={14} />}
                                label={`Turma Fundadora ${LAUNCH_YEAR} • ${FOUNDERS_REMAINING_SLOTS} de ${FOUNDERS_TOTAL_SLOTS} vagas disponíveis`}
                                size="small"
                                sx={{
                                    alignSelf: "flex-start",
                                    height: "auto",
                                    py: 0.5,
                                    px: 0.75,
                                    bgcolor: "primary.50",
                                    color: "primary.main",
                                    border: "1px solid",
                                    borderColor: "primary.200",
                                    fontWeight: 600,
                                    "& .MuiChip-label": {
                                        whiteSpace: "normal",
                                        lineHeight: 1.35,
                                    },
                                }}
                            />

                            <Typography
                                variant="h2"
                                sx={{
                                    fontSize: { xs: "1.7rem", sm: "2.15rem", md: "2.45rem" },
                                    fontWeight: 800,
                                    lineHeight: 1.15,
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                Entre no grupo das {FOUNDERS_TOTAL_SLOTS} primeiras óticas com
                                condição de lançamento.
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                lineHeight={1.7}
                            >
                                Estou abrindo apenas {FOUNDERS_TOTAL_SLOTS} vagas nesta primeira
                                fase para acompanhar cada implantação de perto, migrar seus
                                dados antigos e ajustar cada detalhe à rotina da sua loja.
                            </Typography>

                            <Divider />

                            <Stack spacing={1.5}>
                                {FOUNDER_BENEFITS.map((benefit) => (
                                    <Stack
                                        key={benefit}
                                        direction="row"
                                        spacing={1.25}
                                        alignItems="flex-start"
                                    >
                                        <CheckCircle2
                                            size={18}
                                            color="#16a34a"
                                            style={{ marginTop: 2, flexShrink: 0 }}
                                        />
                                        <Typography
                                            variant="body2"
                                            fontWeight={500}
                                            color="text.primary"
                                            lineHeight={1.5}
                                        >
                                            {benefit}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Stack>
                    </Grid>

                    {/* Coluna Direita: Card do Formulário */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 2.5, sm: 3.5, md: 4 },
                                borderRadius: 3,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.paper",
                            }}
                        >
                            {!submittedLead ? (
                                <Box
                                    component="form"
                                    onSubmit={handleSubmit(onSubmit)}
                                    noValidate
                                >
                                    <Stack spacing={2.25}>
                                        <Box>
                                            <Typography variant="h6" fontWeight={800}>
                                                Reserve sua vaga fundadora
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                mt={0.25}
                                            >
                                                Leva menos de 30 segundos. Sem cartão de crédito e
                                                sem compromisso.
                                            </Typography>
                                        </Box>

                                        {submitError && (
                                            <Alert severity="error" sx={{ borderRadius: 2 }}>
                                                {submitError}
                                            </Alert>
                                        )}

                                        {/* Campo Honeypot invisível para bloquear bots */}
                                        <Controller
                                            name="website"
                                            control={control}
                                            render={({ field }) => (
                                                <Box
                                                    aria-hidden="true"
                                                    sx={{
                                                        position: "absolute",
                                                        left: "-9999px",
                                                        width: "1px",
                                                        height: "1px",
                                                        overflow: "hidden",
                                                    }}
                                                >
                                                    <input
                                                        {...field}
                                                        type="text"
                                                        tabIndex={-1}
                                                        autoComplete="off"
                                                        placeholder="Não preencha este campo"
                                                    />
                                                </Box>
                                            )}
                                        />

                                        {/* Nome */}
                                        <Controller
                                            name="name"
                                            control={control}
                                            rules={{
                                                required: "Informe seu nome",
                                                minLength: {
                                                    value: 2,
                                                    message: "Digite seu nome completo",
                                                },
                                            }}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Seu nome"
                                                    placeholder="Ex.: Carlos Eduardo"
                                                    size="small"
                                                    fullWidth
                                                    error={!!errors.name}
                                                    helperText={errors.name?.message}
                                                />
                                            )}
                                        />

                                        {/* Nome da Ótica */}
                                        <Controller
                                            name="opticalName"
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
                                                    label="Nome da ótica"
                                                    placeholder="Ex.: Ótica Visão Clara"
                                                    size="small"
                                                    fullWidth
                                                    error={!!errors.opticalName}
                                                    helperText={errors.opticalName?.message}
                                                />
                                            )}
                                        />

                                        {/* WhatsApp */}
                                        <Controller
                                            name="whatsapp"
                                            control={control}
                                            rules={{
                                                required: "Informe seu WhatsApp com DDD",
                                                validate: (val) => {
                                                    const digits = (val || "").replace(/\D/g, "");
                                                    return (
                                                        digits.length >= 10 ||
                                                        "Digite um WhatsApp válido com DDD"
                                                    );
                                                },
                                            }}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            formatBrazilianPhone(e.target.value)
                                                        )
                                                    }
                                                    label="WhatsApp com DDD"
                                                    placeholder="(98) 99999-9999"
                                                    size="small"
                                                    fullWidth
                                                    inputProps={{ inputMode: "tel" }}
                                                    error={!!errors.whatsapp}
                                                    helperText={errors.whatsapp?.message}
                                                />
                                            )}
                                        />

                                        {/* Quantidade de lojas */}
                                        <Controller
                                            name="storesCount"
                                            control={control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    select
                                                    label="Quantas lojas você tem hoje?"
                                                    size="small"
                                                    fullWidth
                                                >
                                                    {STORES_OPTIONS.map((opt) => (
                                                        <MenuItem key={opt} value={opt}>
                                                            {opt}
                                                        </MenuItem>
                                                    ))}
                                                </TextField>
                                            )}
                                        />

                                        {/* Revelação Progressiva do E-mail Opcional */}
                                        {!showEmailField && (
                                            <Box>
                                                <Button
                                                    type="button"
                                                    variant="text"
                                                    size="small"
                                                    startIcon={<Mail size={15} />}
                                                    onClick={() => setShowEmailField(true)}
                                                    sx={{
                                                        px: 0.5,
                                                        fontWeight: 600,
                                                        color: "text.secondary",
                                                        "&:hover": {
                                                            color: "primary.main",
                                                            bgcolor: "transparent",
                                                        },
                                                    }}
                                                >
                                                    Adicionar meu e-mail (opcional)
                                                </Button>
                                            </Box>
                                        )}

                                        <Collapse in={showEmailField} unmountOnExit>
                                            <Controller
                                                name="email"
                                                control={control}
                                                rules={{
                                                    validate: (val) => {
                                                        const result = validateBusinessEmail(val);
                                                        return result.valid || result.message;
                                                    },
                                                }}
                                                render={({ field }) => (
                                                    <Autocomplete
                                                        freeSolo
                                                        options={emailSuggestions}
                                                        inputValue={field.value || ""}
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
                                                                label="E-mail para receber confirmação (opcional)"
                                                                placeholder="voce@suaotica.com.br"
                                                                size="small"
                                                                fullWidth
                                                                error={!!errors.email}
                                                                helperText={
                                                                    errors.email?.message ||
                                                                    "Enviaremos o resumo da sua vaga fundadora por e-mail"
                                                                }
                                                            />
                                                        )}
                                                    />
                                                )}
                                            />
                                        </Collapse>

                                        {/* Botão Principal */}
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            size="large"
                                            fullWidth
                                            disabled={isSubmitting}
                                            endIcon={<ArrowRight size={18} />}
                                            sx={{
                                                py: 1.35,
                                                fontWeight: 700,
                                                fontSize: "0.95rem",
                                            }}
                                        >
                                            {isSubmitting
                                                ? "Reservando sua vaga..."
                                                : "Garantir minha vaga fundadora"}
                                        </Button>

                                        {/* Segurança / LGPD */}
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            justifyContent="center"
                                            spacing={0.75}
                                            sx={{ color: "text.secondary" }}
                                        >
                                            <Lock size={13} />
                                            <Typography variant="caption">
                                                Seus dados ficam protegidos e nunca enviamos
                                                spam.
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                </Box>
                            ) : (
                                /* Estado de Sucesso Confirmado */
                                <Stack spacing={2.5} py={1}>
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <Box
                                            sx={{
                                                width: 44,
                                                height: 44,
                                                borderRadius: 2,
                                                bgcolor: "success.50",
                                                color: "success.main",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <ShieldCheck size={24} />
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" fontWeight={800}>
                                                Cadastro recebido com sucesso!
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                Vaga pré-reservada para{" "}
                                                <strong>{submittedLead.opticalName}</strong>.
                                            </Typography>
                                        </Box>
                                    </Stack>

                                    <Alert severity="success" sx={{ borderRadius: 2 }}>
                                        {submittedLead.email?.trim()
                                            ? `Enviamos uma confirmação para ${submittedLead.email.trim()} e em breve vou te chamar no WhatsApp ${submittedLead.whatsapp}.`
                                            : `Em breve vou te chamar pessoalmente no WhatsApp ${submittedLead.whatsapp} para apresentar o PrismaFlow.`}
                                    </Alert>

                                    <Button
                                        component="a"
                                        href={buildLeadWhatsAppUrl(submittedLead)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variant="contained"
                                        size="large"
                                        fullWidth
                                        startIcon={<MessageCircle size={18} />}
                                        sx={{
                                            py: 1.35,
                                            fontWeight: 700,
                                            bgcolor: "#16a34a",
                                            "&:hover": { bgcolor: "#15803d" },
                                        }}
                                    >
                                        Adiantar conversa no WhatsApp agora
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="text"
                                        size="small"
                                        onClick={handleResetForm}
                                        sx={{ color: "text.secondary", fontWeight: 500 }}
                                    >
                                        Cadastrar outra ótica
                                    </Button>
                                </Stack>
                            )}
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}