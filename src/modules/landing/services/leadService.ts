import emailjs from "@emailjs/browser";

export type LeadPayload = {
  ownerName: string;
  opticalStoreName: string;
  whatsapp: string;
  email?: string;
  /** Campo honeypot invisível para capturar bots */
  website?: string;
  /** Timestamp (ms) de quando o formulário foi renderizado */
  formOpenedAt?: number;
};

export const FOUNDERS_WHATSAPP_NUMBER = "5598989133135";
export const FOUNDERS_TOTAL_SLOTS = 15;
export const FOUNDERS_REMAINING_SLOTS = 13;
export const LAUNCH_YEAR = 2027;
export const FOUNDER_PORTFOLIO_URL = "https://marcosvinireiss.vercel.app/";

const RATE_LIMIT_STORAGE_KEY = "prismaflow_lead_submissions_v2";
const MIN_FORM_FILL_TIME_MS = 2500;
const COOLDOWN_BETWEEN_SUBMITS_MS = 60 * 1000;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMITS_PER_WINDOW = 2;

let isDispatchInFlight = false;

const BLOCKED_EMAIL_LOCAL_PARTS = new Set([
  "email",
  "e-mail",
  "teste",
  "test",
  "testing",
  "exemplo",
  "example",
  "admin",
  "administrador",
  "usuario",
  "user",
  "nome",
  "name",
  "asdf",
  "qwer",
  "123",
  "1234",
  "12345",
  "123456",
  "sememail",
  "sem-email",
  "naotenho",
  "nao-tenho",
  "none",
  "null",
  "undefined",
  "fake",
  "spam",
  "noreply",
  "no-reply",
]);

const BLOCKED_EMAIL_DOMAINS = new Set([
  "email.com",
  "email.com.br",
  "teste.com",
  "teste.com.br",
  "test.com",
  "example.com",
  "example.org",
  "example.net",
  "exemplo.com",
  "exemplo.com.br",
  "dominio.com",
  "dominio.com.br",
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "guerrillamail.com",
  "guerrillamail.net",
  "yopmail.com",
  "yopmail.fr",
  "throwawaymail.com",
  "fakeinbox.com",
  "trashmail.com",
  "getnada.com",
  "dispostable.com",
  "maildrop.cc",
  "sharklasers.com",
  "mohmal.com",
  "mintemail.com",
  "gmial.com",
  "gamil.com",
  "hotmal.com",
  "outlok.com",
]);

export function validateOwnerName(rawName?: string): {
  valid: boolean;
  message?: string;
} {
  const name = (rawName ?? "").trim();
  if (!name) {
    return { valid: false, message: "Informe o seu nome." };
  }
  if (name.length < 3) {
    return {
      valid: false,
      message: "Digite seu nome com pelo menos 3 letras.",
    };
  }
  if (/^\d+$/.test(name)) {
    return { valid: false, message: "Digite um nome válido." };
  }
  return { valid: true };
}

export function validateOpticalStoreName(rawStore?: string): {
  valid: boolean;
  message?: string;
} {
  const store = (rawStore ?? "").trim();
  if (!store) {
    return { valid: false, message: "Informe o nome da sua ótica." };
  }
  if (store.length < 2) {
    return { valid: false, message: "Digite o nome da ótica." };
  }
  return { valid: true };
}

export function validateBrazilianWhatsApp(rawPhone?: string): {
  valid: boolean;
  message?: string;
} {
  const digits = (rawPhone ?? "").replace(/\D/g, "");
  if (!digits) {
    return { valid: false, message: "Informe seu WhatsApp com DDD." };
  }
  if (digits.length < 10 || digits.length > 11) {
    return {
      valid: false,
      message: "Digite um WhatsApp válido com DDD (ex.: (98) 99999-9999).",
    };
  }
  if (/^(\d)\1+$/.test(digits.slice(2))) {
    return {
      valid: false,
      message:
        "Esse número de WhatsApp parece inválido. Verifique a digitação.",
    };
  }
  return { valid: true };
}

export function validateBusinessEmail(rawEmail?: string): {
  valid: boolean;
  message?: string;
} {
  const email = (rawEmail ?? "").trim().toLowerCase();

  if (!email) {
    return { valid: true };
  }

  if (email.length > 254 || email.includes("..")) {
    return {
      valid: false,
      message: "Digite um endereço de e-mail válido.",
    };
  }

  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      message: "Formato de e-mail inválido. Verifique o @ e o domínio.",
    };
  }

  const [localPart, domain] = email.split("@");
  const domainRoot = domain.split(".")[0];

  if (localPart === domainRoot) {
    return {
      valid: false,
      message: "Por favor, informe um e-mail real para receber a confirmação.",
    };
  }

  if (/^(.)\1{2,}$/.test(localPart)) {
    return {
      valid: false,
      message: "Esse endereço de e-mail parece fictício. Use um e-mail real.",
    };
  }

  if (BLOCKED_EMAIL_LOCAL_PARTS.has(localPart)) {
    return {
      valid: false,
      message: "Por favor, informe seu e-mail pessoal ou da ótica.",
    };
  }

  if (BLOCKED_EMAIL_DOMAINS.has(domain)) {
    return {
      valid: false,
      message:
        "Domínio de e-mail inválido ou temporário. Verifique a digitação.",
    };
  }

  return { valid: true };
}

function getValidRateLimitTimestamps(now: number): number[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (ts): ts is number => typeof ts === "number" && now - ts < WINDOW_MS,
    );
  } catch {
    return [];
  }
}

function assertRateLimitAllowed(): void {
  const now = Date.now();
  const timestamps = getValidRateLimitTimestamps(now);

  const lastSubmit = timestamps[timestamps.length - 1];
  if (lastSubmit && now - lastSubmit < COOLDOWN_BETWEEN_SUBMITS_MS) {
    const waitSeconds = Math.ceil(
      (COOLDOWN_BETWEEN_SUBMITS_MS - (now - lastSubmit)) / 1000,
    );
    throw new Error(
      `Você já enviou uma solicitação há pouco. Aguarde ${waitSeconds}s ou fale direto no WhatsApp.`,
    );
  }

  if (timestamps.length >= MAX_SUBMITS_PER_WINDOW) {
    throw new Error(
      "Muitas tentativas seguidas detectadas. Para atendimento imediato, clique no botão do WhatsApp.",
    );
  }
}

function registerRateLimitSuccess(): void {
  if (typeof window === "undefined") return;
  const now = Date.now();
  const timestamps = getValidRateLimitTimestamps(now);

  try {
    window.localStorage.setItem(
      RATE_LIMIT_STORAGE_KEY,
      JSON.stringify([...timestamps, now]),
    );
  } catch {
    // Ignora bloqueio de storage em navegação privada restrita
  }
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Olá, Marcos! Vi a página do PrismaFlow e quero saber como funciona para a minha ótica.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${FOUNDERS_WHATSAPP_NUMBER}?text=${text}`;
}

export function buildLeadWhatsAppUrl(lead: Partial<LeadPayload>): string {
  const cleanName = (lead.ownerName ?? "").trim();
  const cleanOptical = (lead.opticalStoreName ?? "").trim();
  const cleanEmail = (lead.email ?? "").trim();
  const firstName = cleanName.split(" ")[0] || cleanName;

  const message = [
    `Olá, Marcos! Acabei de me cadastrar para uma das ${FOUNDERS_TOTAL_SLOTS} vagas pioneiras do PrismaFlow.`,
    ``,
    firstName ? `• Nome: ${firstName}` : null,
    cleanOptical ? `• Ótica: ${cleanOptical}` : null,
    cleanEmail ? `• E-mail: ${cleanEmail}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return buildWhatsAppUrl(message);
}

export async function submitFounderLead(lead: LeadPayload): Promise<void> {
  if (isDispatchInFlight) {
    throw new Error("Seu cadastro já está sendo enviado. Aguarde um instante.");
  }

  // 1. Proteção Honeypot (único caso intencionalmente descartado sem gastar cota)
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
    // 5. Notificação interna para você (Marcos) — variáveis exatas do template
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
