// Já estruturado como camada de serviço única: hoje dispara via EmailJS
// para marcosvinireiss@gmail.com e monta o link de redirecionamento do
// WhatsApp (5598989133135); quando você criar a tabela/endpoint de leads
// no backend, basta substituir o miolo de submitFounderLead
// por api.post("/leads", payload).

import emailjs from "@emailjs/browser";
import type {
  FounderLeadPayload,
  LeadSubmissionResult,
} from "../types/landingTypes";

export const COMMERCIAL_WHATSAPP_NUMBER = "5598989133135";
export const FOUNDERS_TOTAL_SLOTS = 15;
export const LAUNCH_YEAR = 2027;
export const FOUNDER_PORTFOLIO_URL = "https://marcosvinireiss.vercel.app/";

const STORES_LABELS: Record<FounderLeadPayload["storesCount"], string> = {
  "1": "1 loja",
  "2-3": "2 a 3 lojas",
  "4+": "4 ou mais lojas",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage = `Olá! Vim pela página do PrismaFlow e tenho interesse em garantir uma das ${FOUNDERS_TOTAL_SLOTS} vagas de Ótica Fundadora (${LAUNCH_YEAR}) com mensalidade vitalícia com desconto.`;
  const text = encodeURIComponent(customMessage ?? defaultMessage);
  return `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${text}`;
}

export function buildLeadWhatsAppUrl(payload: FounderLeadPayload): string {
  const lines = [
    `Olá! Acabei de me cadastrar na Lista VIP de Óticas Fundadoras (${LAUNCH_YEAR}) do *PrismaFlow*:`,
    "",
    `• *Responsável:* ${payload.ownerName}`,
    `• *Ótica:* ${payload.opticalStoreName}`,
    `• *WhatsApp:* ${payload.whatsapp}`,
    ...(payload.email?.trim() ? [`• *E-mail:* ${payload.email.trim()}`] : []),
    `• *Unidades:* ${STORES_LABELS[payload.storesCount]}`,
    "",
    "Quero garantir minha vaga com mensalidade vitalícia com desconto!",
  ];

  return buildWhatsAppUrl(lines.join("\n"));
}

export async function submitFounderLead(
  payload: FounderLeadPayload,
): Promise<LeadSubmissionResult> {
  const whatsappUrl = buildLeadWhatsAppUrl(payload);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // Futuramente, substituir este bloco por: await api.post("/public/leads", payload);
  if (!serviceId || !templateId || !publicKey) {
    return {
      success: true,
      channel: "whatsapp_fallback",
      whatsappUrl,
    };
  }

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: "marcosvinireiss@gmail.com",
        owner_name: payload.ownerName,
        optical_store_name: payload.opticalStoreName,
        whatsapp: payload.whatsapp,
        email: payload.email?.trim() || "Não informado",
        stores_count: STORES_LABELS[payload.storesCount],
        submitted_at: new Date().toLocaleString("pt-BR"),
      },
      { publicKey },
    );

    return {
      success: true,
      channel: "email",
      whatsappUrl,
    };
  } catch {
    return {
      success: true,
      channel: "whatsapp_fallback",
      whatsappUrl,
    };
  }
}
