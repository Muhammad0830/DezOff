export const LEAD_LIMITS = {
  nameMax: 100,
  phoneMax: 30,
  messageMax: 1000,
  honeypotMax: 100,
  pageUrlMax: 300,
} as const;

/**
 * Normalizes an Uzbek phone input (e.g. "+998 77 081 86 86", "998770818686",
 * "+998-77-081-86-86") into canonical "+998XXXXXXXXX" format.
 * Returns null if the input is not a valid 12-digit Uzbekistan (+998) number.
 */
export function normalizeUzbekPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("998")) {
    return `+${digits}`;
  }
  return null;
}

export function cleanTextField(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}
