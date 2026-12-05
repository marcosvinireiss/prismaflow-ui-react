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

export type ValidationResult = {
  valid: boolean;
  message?: string;
};

export const FOUNDERS_WHATSAPP_NUMBER = "5598989133135";
export const FOUNDERS_TOTAL_SLOTS = 15;
export const FOUNDERS_REMAINING_SLOTS = 13;
export const LAUNCH_YEAR = 2027;
export const FOUNDER_PORTFOLIO_URL = "https://marcosvinireiss.vercel.app/";

export const RATE_LIMIT_STORAGE_KEY = "prismaflow_lead_submissions_v2";
export const MIN_FORM_FILL_TIME_MS = 2500;
export const COOLDOWN_BETWEEN_SUBMITS_MS = 60 * 1000;
export const WINDOW_MS = 15 * 60 * 1000;
export const MAX_SUBMITS_PER_WINDOW = 2;

export const BLOCKED_EMAIL_LOCAL_PARTS = new Set([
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

export const BLOCKED_EMAIL_DOMAINS = new Set([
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
