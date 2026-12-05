import {
  BLOCKED_EMAIL_DOMAINS,
  BLOCKED_EMAIL_LOCAL_PARTS,
  type ValidationResult,
} from "./constants";

export function validateOwnerName(rawName?: string): ValidationResult {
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

export function validateOpticalStoreName(rawStore?: string): ValidationResult {
  const store = (rawStore ?? "").trim();
  if (!store) {
    return { valid: false, message: "Informe o nome da sua ótica." };
  }
  if (store.length < 2) {
    return { valid: false, message: "Digite o nome da ótica." };
  }
  return { valid: true };
}

export function validateBrazilianWhatsApp(rawPhone?: string): ValidationResult {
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

export function validateBusinessEmail(rawEmail?: string): ValidationResult {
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
