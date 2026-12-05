import {
  FOUNDERS_TOTAL_SLOTS,
  FOUNDERS_WHATSAPP_NUMBER,
  type LeadPayload,
} from "./constants";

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
