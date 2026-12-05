import {
    Alert,
    Autocomplete,
    Box,
    Button,
    CircularProgress,
    Collapse,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { ArrowRight, Lock, Mail, MessageCircle } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Controller, type FieldErrors, useForm } from "react-hook-form";
import { useNotification } from "@/context/NotificationContext";
import {
    buildWhatsAppUrl,
    type LeadPayload,
    submitFounderLead,
    validateBrazilianWhatsApp,
    validateBusinessEmail,
    validateOpticalStoreName,
    validateOwnerName,
} from "../../services/leadService";
import {
    EMAIL_DOMAINS,
    formatBrazilianPhone,
    type OfferFormValues,
} from "./types";

type OfferFormCardProps = {
    onSuccess: (lead: LeadPayload) => void;
};

export default function OfferFormCard({ onSuccess }: OfferFormCardProps) {
    const { addNotification } = useNotification();
    const formOpenedAtRef = useRef<number>(Date.now());
    const submitLockRef = useRef<boolean>(false);

    const [showEmailField, setShowEmailField] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        control,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<OfferFormValues>({
        mode: "onSubmit",
        reValidateMode: "onChange",
        defaultValues: {
            ownerName: "",
            opticalStoreName: "",
            whatsapp: "",
            email: "",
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

    // Impede disparo ao serviço quando houver erros indiscutíveis de validação e exibe toast
    const onInvalid = (formErrors: FieldErrors<OfferFormValues>) => {
        const firstErrorMessage =
            formErrors.ownerName?.message ||
            formErrors.opticalStoreName?.message ||
            formErrors.whatsapp?.message ||
            formErrors.email?.message ||
            "Verifique os campos destacados antes de continuar.";

        addNotification(firstErrorMessage, "error");
    };

    const onSubmit = async (data: OfferFormValues) => {
        if (submitLockRef.current || isSubmitting) return;
        submitLockRef.current = true;
        setSubmitError(null);

        try {
            const payload: LeadPayload = {
                ownerName: data.ownerName.trim(),
                opticalStoreName: data.opticalStoreName.trim(),
                whatsapp: data.whatsapp.trim(),
                email: data.email.trim() || undefined,
                website: data.website,
                formOpenedAt: formOpenedAtRef.current,
            };

            await submitFounderLead(payload);
            onSuccess(payload);

            addNotification(
                payload.email
                    ? "Vaga reservada! Enviamos a confirmação para seu e-mail (confira também a caixa de spam)."
                    : "Vaga reservada com sucesso! Em breve vou te chamar no WhatsApp.",
                "success"
            );
        } catch (err) {
            const fallbackMessage =
                "Tivemos uma instabilidade técnica ao enviar seu cadastro. Por favor, fale diretamente comigo no WhatsApp até resolvermos.";
            const message =
                err instanceof Error && err.message ? err.message : fallbackMessage;

            setSubmitError(message);
            addNotification(message, "error");
        } finally {
            submitLockRef.current = false;
        }
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            noValidate
        >
            <Stack spacing={2.25}>
                <Box>
                    <Typography variant="h6" fontWeight={800}>
                        Reserve sua vaga fundadora
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={0.25}>
                        Leva menos de 30 segundos. Sem cartão de crédito e sem
                        compromisso.
                    </Typography>
                </Box>

                {submitError && (
                    <Alert
                        severity="error"
                        sx={{ borderRadius: 2 }}
                        action={
                            <Button
                                component="a"
                                href={buildWhatsAppUrl(
                                    "Olá, Marcos! Tentei reservar minha vaga fundadora pelo formulário do PrismaFlow mas ocorreu um erro técnico. Pode me ajudar?"
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                color="error"
                                size="small"
                                startIcon={<MessageCircle size={14} />}
                                sx={{ fontWeight: 700, whiteSpace: "nowrap" }}
                            >
                                WhatsApp
                            </Button>
                        }
                    >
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

                {/* Seu Nome */}
                <Controller
                    name="ownerName"
                    control={control}
                    rules={{
                        validate: (val) => {
                            const res = validateOwnerName(val);
                            return res.valid || res.message;
                        },
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Seu nome"
                            placeholder="Ex.: Carlos Eduardo"
                            size="small"
                            fullWidth
                            disabled={isSubmitting}
                            error={!!errors.ownerName}
                            helperText={errors.ownerName?.message}
                        />
                    )}
                />

                {/* Nome da Ótica */}
                <Controller
                    name="opticalStoreName"
                    control={control}
                    rules={{
                        validate: (val) => {
                            const res = validateOpticalStoreName(val);
                            return res.valid || res.message;
                        },
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Nome da ótica"
                            placeholder="Ex.: Ótica Visão Clara"
                            size="small"
                            fullWidth
                            disabled={isSubmitting}
                            error={!!errors.opticalStoreName}
                            helperText={errors.opticalStoreName?.message}
                        />
                    )}
                />

                {/* WhatsApp */}
                <Controller
                    name="whatsapp"
                    control={control}
                    rules={{
                        validate: (val) => {
                            const res = validateBrazilianWhatsApp(val);
                            return res.valid || res.message;
                        },
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            onChange={(e) =>
                                field.onChange(formatBrazilianPhone(e.target.value))
                            }
                            label="WhatsApp com DDD"
                            placeholder="(98) 99999-9999"
                            size="small"
                            fullWidth
                            disabled={isSubmitting}
                            inputProps={{ inputMode: "tel" }}
                            error={!!errors.whatsapp}
                            helperText={errors.whatsapp?.message}
                        />
                    )}
                />

                {/* Revelação Progressiva do E-mail Opcional */}
                {!showEmailField && (
                    <Box>
                        <Button
                            type="button"
                            variant="text"
                            size="small"
                            disabled={isSubmitting}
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
                                const res = validateBusinessEmail(val);
                                return res.valid || res.message;
                            },
                        }}
                        render={({ field }) => (
                            <Autocomplete
                                freeSolo
                                disabled={isSubmitting}
                                options={emailSuggestions}
                                inputValue={field.value || ""}
                                onInputChange={(_, newValue) =>
                                    field.onChange(newValue)
                                }
                                onChange={(_, newValue) =>
                                    field.onChange(
                                        typeof newValue === "string" ? newValue : ""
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

                {/* Botão Principal com Estado de Carregamento Refinado */}
                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={isSubmitting}
                    startIcon={
                        isSubmitting ? (
                            <CircularProgress size={16} color="inherit" />
                        ) : undefined
                    }
                    endIcon={!isSubmitting ? <ArrowRight size={18} /> : undefined}
                    sx={{
                        py: 1.35,
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        transition: "all 0.2s ease",
                        "&.Mui-disabled": {
                            bgcolor: "primary.main",
                            color: "#ffffff",
                            opacity: 0.82,
                        },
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
                        Seus dados ficam protegidos e nunca enviamos spam.
                    </Typography>
                </Stack>
            </Stack>
        </Box>
    );
}