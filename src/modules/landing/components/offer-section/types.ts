export type OfferFormValues = {
  ownerName: string;
  opticalStoreName: string;
  whatsapp: string;
  email: string;
  website: string; // Honeypot invisível
};

export const EMAIL_DOMAINS = [
  "gmail.com",
  "hotmail.com",
  "outlook.com",
  "yahoo.com.br",
  "icloud.com",
];

export const FOUNDER_BENEFITS = [
  "Desconto vitalício na mensalidade garantido na assinatura",
  "Ajuda direta na importação das informações do sistema antigo, se houver",
  "Atendimento direto comigo no WhatsApp, sem robô nem fila",
  "Sem fidelidade e sem multa de cancelamento",
];

export function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
