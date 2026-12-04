export type StoresCountOption = "1" | "2-3" | "4+";

export interface FounderLeadPayload {
  ownerName: string;
  opticalStoreName: string;
  whatsapp: string;
  email?: string;
  storesCount: StoresCountOption;
}

export interface LeadSubmissionResult {
  success: boolean;
  channel: "email" | "whatsapp_fallback";
  whatsappUrl: string;
}
