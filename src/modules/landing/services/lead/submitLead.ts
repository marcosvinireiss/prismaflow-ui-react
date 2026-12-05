import emailjs from "@emailjs/browser";
import {
  FOUNDERS_TOTAL_SLOTS,
  LAUNCH_YEAR,
  MIN_FORM_FILL_TIME_MS,
  type LeadPayload,
} from "./constants";
import { assertRateLimitAllowed, registerRateLimitSuccess } from "./rateLimit";
import {
  validateBrazilianWhatsApp,
  validateBusinessEmail,
  validateOpticalStoreName,
  validateOwnerName,
} from "./validators";
import { buildWhatsAppUrl } from "./whatsapp";

let isDispatchInFlight = false;

export async function submitFounderLead(lead: LeadPayload): Promise<void> {
  if (isDispatchInFlight) {
    throw new Error("Seu cadastro já está sendo enviado. Aguarde um instante.");
  }

  // 1. Proteção Honeypot
  if ((lead.website ?? "").trim().length > 0) {
    throw new Error(
      "Não foi possível validar o envio automático. Por favor, fale conosco direto pelo WhatsApp.",
    );
  }

  // 2. Proteção contra submissão instantânea automatizada (< 2.5s)
  if (
    typeof lead.formOpenedAt === "number" &&
    Date.now() - lead.formOpenedAt < MIN_FORM_FILL_TIME_MS
  ) {
    throw new Error(
      "Envio muito rápido detectado. Confira seus dados e tente novamente.",
    );
  }

  // 3. Validações de domínio
  const nameCheck = validateOwnerName(lead.ownerName);
  if (!nameCheck.valid) {
    throw new Error(nameCheck.message);
  }

  const storeCheck = validateOpticalStoreName(lead.opticalStoreName);
  if (!storeCheck.valid) {
    throw new Error(storeCheck.message);
  }

  const phoneCheck = validateBrazilianWhatsApp(lead.whatsapp);
  if (!phoneCheck.valid) {
    throw new Error(phoneCheck.message);
  }

  const emailCheck = validateBusinessEmail(lead.email);
  if (!emailCheck.valid) {
    throw new Error(emailCheck.message);
  }

  // 4. Rate limiting anti-flood
  assertRateLimitAllowed();

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const adminTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const autoReplyTemplateId = import.meta.env
    .VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const adminRecipientEmail = (
    import.meta.env.VITE_ADMIN_EMAIL || "marcosvinireiss@gmail.com"
  ).trim();

  if (!serviceId || !adminTemplateId || !publicKey) {
    throw new Error(
      "Nosso formulário passa por uma instabilidade técnica no momento. Por favor, entre em contato direto pelo WhatsApp para garantir sua vaga.",
    );
  }

  const cleanName = lead.ownerName.trim();
  const firstName = cleanName.split(" ")[0] || cleanName;
  const cleanOptical = lead.opticalStoreName.trim();
  const cleanWhatsapp = lead.whatsapp.trim();
  const cleanEmail = (lead.email ?? "").trim().toLowerCase();
  const submittedAt = new Date().toLocaleString("pt-BR");

  isDispatchInFlight = true;

  try {
    // 5. Notificação interna para você (Marcos)
    const adminNotification = emailjs.send(
      serviceId,
      adminTemplateId,
      {
        to_email: adminRecipientEmail,
        reply_to: cleanEmail || adminRecipientEmail,
        owner_name: cleanName,
        optical_store_name: cleanOptical,
        whatsapp: cleanWhatsapp,
        email: cleanEmail || "Não informado",
        submitted_at: submittedAt,
        founders_slots: String(FOUNDERS_TOTAL_SLOTS),
        launch_year: String(LAUNCH_YEAR),
      },
      { publicKey },
    );

    // 6. Auto-resposta de funil para o lead (somente se informou e-mail)
    const leadAutoReply =
      cleanEmail && autoReplyTemplateId
        ? emailjs.send(
            serviceId,
            autoReplyTemplateId,
            {
              to_email: cleanEmail,
              to_name: firstName,
              owner_name: cleanName,
              optical_store_name: cleanOptical,
              optical_name: cleanOptical,
              whatsapp_url: buildWhatsAppUrl(
                `Olá, Marcos! Recebi seu e-mail de confirmação do PrismaFlow para a ${cleanOptical} e quero agendar uma conversa rápida.`,
              ),
              founders_slots: String(FOUNDERS_TOTAL_SLOTS),
              launch_year: String(LAUNCH_YEAR),
            },
            { publicKey },
          )
        : Promise.resolve();

    const [adminResult, autoReplyResult] = await Promise.allSettled([
      adminNotification,
      leadAutoReply,
    ]);

    if (adminResult.status === "rejected") {
      console.error(
        "[PrismaFlow Lead] Falha ao enviar notificação interna:",
        adminResult.reason,
      );
      throw new Error(
        "Tivemos uma instabilidade ao registrar seu cadastro agora. Por favor, clique no botão do WhatsApp para falar comigo diretamente.",
      );
    }

    if (autoReplyResult.status === "rejected") {
      console.error(
        "[PrismaFlow Lead] Falha ao enviar auto-resposta:",
        autoReplyResult.reason,
      );
    }

    registerRateLimitSuccess();
  } finally {
    isDispatchInFlight = false;
  }
}
