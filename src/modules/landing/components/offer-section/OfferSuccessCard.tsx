import { Alert, Box, Button, Stack, Typography } from "@mui/material";
import { MailCheck, MessageCircle, ShieldCheck } from "lucide-react";
import {
    buildLeadWhatsAppUrl,
    type LeadPayload,
} from "../../services/leadService";

type OfferSuccessCardProps = {
    lead: LeadPayload;
    onReset: () => void;
};

export default function OfferSuccessCard({
    lead,
    onReset,
}: OfferSuccessCardProps) {
    const hasEmail = Boolean(lead.email?.trim());

    return (
        <Stack spacing={2.5} py={0.5}>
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
                        <strong>{lead.opticalStoreName}</strong>.
                    </Typography>
                </Box>
            </Stack>

            <Alert severity="success" sx={{ borderRadius: 2 }}>
                {hasEmail
                    ? `Enviamos uma confirmação para ${lead.email?.trim()} e em breve vou te chamar no WhatsApp ${lead.whatsapp}.`
                    : `Em breve vou te chamar pessoalmente no WhatsApp ${lead.whatsapp} para apresentar o PrismaFlow.`}
            </Alert>

            {hasEmail && (
                <Alert
                    severity="info"
                    icon={<MailCheck size={18} />}
                    sx={{ borderRadius: 2 }}
                >
                    Não encontrou o e-mail na caixa de entrada? Confira também a aba
                    de <strong>Promoções</strong>, <strong>Spam</strong> ou{" "}
                    <strong>Lixeira</strong> e marque como confiável.
                </Alert>
            )}

            <Button
                component="a"
                href={buildLeadWhatsAppUrl(lead)}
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
                onClick={onReset}
                sx={{ color: "text.secondary", fontWeight: 500 }}
            >
                Cadastrar outra ótica
            </Button>
        </Stack>
    );
}