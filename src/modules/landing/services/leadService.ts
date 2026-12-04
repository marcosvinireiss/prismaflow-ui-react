import emailjs from "@emailjs/browser";

export type LeadPayload = {
  name?: string;
  opticalName?: string;
  whatsapp?: string;
  email?: string;
  storesCount?: string;
  mainPain?: string;
  /** Campo honeypot invisível para capturar bots */
  website?: string;
  /** Timestamp (ms) de quando o formulário foi renderizado */
  formOpenedAt?: number;
};

export const FOUNDERS_WHATSAPP_NUMBER = "5598984316503";
export const FOUNDERS_TOTAL_SLOTS = 15;
export const FOUNDERS_REMAINING_SLOTS = 13;
export const LAUNCH_YEAR = 2026;
export const FOUNDER_PORTFOLIO_URL = "https://marcosvinireiss.vercel.app/";

const RATE_LIMIT_STORAGE_KEY = "prismaflow_lead_submissions_v1";
const MIN_FORM_FILL_TIME_MS = 2500; // 2.5s mínimos para preencher
const COOLDOWN_BETWEEN_SUBMITS_MS = 60 * 1000; // 1 minuto entre envios
const WINDOW_MS = 15 * 60 * 1000; // Janela de 15 minutos
const MAX_SUBMITS_PER_WINDOW = 2; // Máximo 2 envios a cada 15 min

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

export function validateBusinessEmail(rawEmail?: string): {
  valid: boolean;
  message?: string;
} {
  const email = (rawEmail ?? "").trim().toLowerCase();

  // Campo é opcional: vazio é permitido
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

  // Bloqueia espelhos como email@email.com, contato@contato.com.br, abc@abc.com
  if (localPart === domainRoot) {
    return {
      valid: false,
      message: "Por favor, informe um e-mail real para receber a confirmação.",
    };
  }

  // Bloqueia sequências repetidas como aaaa@gmail.com ou 1111@hotmail.com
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

function checkAndRegisterRateLimit(): void {
  if (typeof window === "undefined") return;

  const now = Date.now();
  let timestamps: number[] = [];

  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        timestamps = parsed.filter(
          (ts): ts is number => typeof ts === "number" && now - ts < WINDOW_MS,
        );
      }
    }
  } catch {
    // Ignora bloqueio de storage em navegação privada restrita
  }

  const lastSubmit = timestamps[timestamps.length - 1];
  if (lastSubmit && now - lastSubmit < COOLDOWN_BETWEEN_SUBMITS_MS) {
    const waitSeconds = Math.ceil(
      (COOLDOWN_BETWEEN_SUBMITS_MS - (now - lastSubmit)) / 1000,
    );
    throw new Error(
      `Você já enviou uma solicitação há pouco. Aguarde ${waitSeconds}s para tentar novamente.`,
    );
  }

  if (timestamps.length >= MAX_SUBMITS_PER_WINDOW) {
    throw new Error(
      "Limite de envios atingido por segurança. Se precisar falar agora, clique no botão do WhatsApp.",
    );
  }

  try {
    window.localStorage.setItem(
      RATE_LIMIT_STORAGE_KEY,
      JSON.stringify([...timestamps, now]),
    );
  } catch {
    // Segue normalmente se storage estiver indisponível
  }
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Olá, Marcos! Vi a página do PrismaFlow e quero saber como funciona para a minha ótica.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${FOUNDERS_WHATSAPP_NUMBER}?text=${text}`;
}

export function buildLeadWhatsAppUrl(lead: LeadPayload): string {
  const cleanName = (lead.name ?? "").trim();
  const cleanOptical = (lead.opticalName ?? "").trim();
  const cleanStores = (lead.storesCount ?? "1 loja").trim();
  const cleanEmail = (lead.email ?? "").trim();
  const firstName = cleanName.split(" ")[0] || cleanName;

  const message = [
    `Olá, Marcos! Acabei de me cadastrar para uma das ${FOUNDERS_TOTAL_SLOTS} vagas fundadoras do PrismaFlow.`,
    ``,
    firstName ? `• Nome: ${firstName}` : null,
    cleanOptical ? `• Ótica: ${cleanOptical}` : null,
    cleanStores ? `• Unidades: ${cleanStores}` : null,
    cleanEmail ? `• E-mail: ${cleanEmail}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return buildWhatsAppUrl(message);
}

export async function submitFounderLead(lead: LeadPayload): Promise<void> {
  // 1. Proteção Honeypot: se o campo oculto foi preenchido por bot, descarta silenciosamente
  if ((lead.website ?? "").trim().length > 0) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return;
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

  // 3. Validação de e-mail legítimo (se preenchido)
  const emailCheck = validateBusinessEmail(lead.email);
  if (!emailCheck.valid) {
    throw new Error(emailCheck.message || "E-mail inválido.");
  }

  // 4. Rate limiting anti-flood / anti-abuso de cota
  checkAndRegisterRateLimit();

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const adminTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const autoReplyTemplateId = import.meta.env
    .VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const cleanName = (lead.name ?? "").trim();
  const firstName = cleanName.split(" ")[0] || cleanName || "Parceiro(a)";
  const cleanOptical = (lead.opticalName ?? "").trim();
  const cleanWhatsapp = (lead.whatsapp ?? "").trim();
  const cleanEmail = (lead.email ?? "").trim().toLowerCase();
  const cleanStores = (lead.storesCount ?? "1 loja").trim();
  const cleanPain = (lead.mainPain ?? "").trim();

  if (!serviceId || !adminTemplateId || !publicKey) {
    console.warn(
      "[PrismaFlow Lead] Variáveis do EmailJS não configuradas. Lead capturado localmente:",
      lead,
    );
    await new Promise((resolve) => setTimeout(resolve, 600));
    return;
  }

  // 5. Notificação interna para você (Marcos)
  const adminNotification = emailjs.send(
    serviceId,
    adminTemplateId,
    {
      lead_name: cleanName || "Não informado",
      optical_name: cleanOptical || "Não informada",
      lead_whatsapp: cleanWhatsapp || "Não informado",
      lead_email: cleanEmail || "Não informado",
      stores_count: cleanStores,
      main_pain: cleanPain || "Não informada",
      submitted_at: new Date().toLocaleString("pt-BR"),
    },
    { publicKey },
  );

  // 6. Auto-resposta de funil para o lead (somente se e-mail válido foi informado)
  const leadAutoReply =
    cleanEmail && autoReplyTemplateId
      ? emailjs.send(
          serviceId,
          autoReplyTemplateId,
          {
            to_email: cleanEmail,
            to_name: firstName,
            full_name: cleanName,
            optical_name: cleanOptical,
            stores_count: cleanStores,
            whatsapp_url: buildWhatsAppUrl(
              `Olá, Marcos! Recebi seu e-mail de confirmação do PrismaFlow${cleanOptical ? ` para a ${cleanOptical}` : ""} e quero agendar uma conversa rápida.`,
            ),
            simulator_url: "https://prismaflow.vercel.app/#simulador",
            founders_slots: String(FOUNDERS_TOTAL_SLOTS),
          },
          { publicKey },
        )
      : Promise.resolve();

  const [adminResult] = await Promise.allSettled([
    adminNotification,
    leadAutoReply,
  ]);

  if (adminResult.status === "rejected") {
    throw adminResult.reason;
  }
}
