export const CONSENT_STORAGE_KEY = "sinyalai_cookie_consent_v1";

export type ConsentChoice = "accepted" | "essential";

export interface ConsentRecord {
  status: ConsentChoice;
  updatedAt: string;
}

export interface GoogleConsentState {
  analytics_storage: "granted" | "denied";
  ad_storage: "denied";
  ad_user_data: "denied";
  ad_personalization: "denied";
}

/**
 * Parses a serialized consent record from storage.
 */
export function parseConsentRecord(raw: string | null | undefined): ConsentRecord | null {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (parsed?.status !== "accepted" && parsed?.status !== "essential") return null;
    return {
      status: parsed.status,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
    };
  } catch {
    return null;
  }
}

/**
 * Maps a Sinyal AI News consent choice to Google Consent Mode v2 parameters.
 */
export function buildConsentUpdate(choice: ConsentChoice): GoogleConsentState {
  return {
    analytics_storage: choice === "accepted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
}

function getDefaultStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

/**
 * Safely reads the stored cookie consent preference.
 */
export function readStoredConsent(storage: Pick<Storage, "getItem"> | null = getDefaultStorage()): ConsentRecord | null {
  if (!storage) return null;
  try {
    return parseConsentRecord(storage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

/**
 * Safely writes the user's cookie consent choice to storage.
 */
export function writeStoredConsent(
  choice: ConsentChoice,
  storage: Pick<Storage, "setItem"> | null = getDefaultStorage(),
  now: Date = new Date(),
): ConsentRecord {
  const record: ConsentRecord = {
    status: choice,
    updatedAt: now.toISOString(),
  };
  if (storage) {
    try {
      storage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      /* Ignore storage quota or private-mode errors */
    }
  }
  return record;
}

/**
 * Safely clears the stored cookie consent choice.
 */
export function clearStoredConsent(storage: Pick<Storage, "removeItem"> | null = getDefaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    /* Ignore storage errors */
  }
}
