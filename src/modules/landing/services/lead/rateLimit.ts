import {
  COOLDOWN_BETWEEN_SUBMITS_MS,
  MAX_SUBMITS_PER_WINDOW,
  RATE_LIMIT_STORAGE_KEY,
  WINDOW_MS,
} from "./constants";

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

export function assertRateLimitAllowed(): void {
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

export function registerRateLimitSuccess(): void {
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
