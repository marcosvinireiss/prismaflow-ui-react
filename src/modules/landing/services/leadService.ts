import emailjs from "@emailjs/browser";

export type LeadPayload = {
  name?: string;
  opticalName?: string;
  whatsapp?: string;
  email?: string;
  storesCount?: string;
  mainPain?: string;
};

export const FOUNDERS_WHATSAPP_NUMBER = "5598984316503";
export const FOUNDERS_TOTAL_SLOTS = 15;
export const FOUNDERS_REMAINING_SLOTS = 13;
export const LAUNCH_YEAR = 2026;
export const FOUNDER_PORTFOLIO_URL = "https://marcosvinireiss.vercel.app/";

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
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const adminTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const autoReplyTemplateId = import.meta.env
    .VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const cleanName = (lead.name ?? "").trim();
  const firstName = cleanName.split(" ")[0] || cleanName || "Parceiro(a)";
  const cleanOptical = (lead.opticalName ?? "").trim();
  const cleanWhatsapp = (lead.whatsapp ?? "").trim();
  const cleanEmail = (lead.email ?? "").trim();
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

  // 1. Notificação interna para você (Marcos)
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

  // 2. Auto-resposta de funil para o lead (apenas se informou e-mail e o template existir)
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
