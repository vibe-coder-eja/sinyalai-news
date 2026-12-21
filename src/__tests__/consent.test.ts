import { describe, it, expect, vi } from "vitest";
import {
  CONSENT_STORAGE_KEY,
  buildConsentUpdate,
  clearStoredConsent,
  parseConsentRecord,
  readStoredConsent,
  writeStoredConsent,
} from "../lib/consent";

function createMemoryStorage(initial: Record<string, string> = {}) {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

describe("consent helpers", () => {
  it("parses valid accepted and essential records and rejects invalid payloads", () => {
    expect(parseConsentRecord(JSON.stringify({ status: "accepted", updatedAt: "2026-12-21T03:00:00.000Z" }))).toEqual({
      status: "accepted",
      updatedAt: "2026-12-21T03:00:00.000Z",
    });
    expect(parseConsentRecord(JSON.stringify({ status: "essential" }))).toEqual({
      status: "essential",
      updatedAt: "",
    });
    expect(parseConsentRecord(JSON.stringify({ status: "other" }))).toBeNull();
    expect(parseConsentRecord("not-json")).toBeNull();
    expect(parseConsentRecord(null)).toBeNull();
  });

  it("maps consent choices to Google Consent Mode v2 parameters", () => {
    expect(buildConsentUpdate("accepted")).toEqual({
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    expect(buildConsentUpdate("essential")).toEqual({
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  });

  it("writes, reads, and clears stored consent safely", () => {
    const storage = createMemoryStorage();
    const fixedDate = new Date("2026-12-21T03:30:00.000Z");

    const written = writeStoredConsent("accepted", storage, fixedDate);
    expect(written).toEqual({ status: "accepted", updatedAt: "2026-12-21T03:30:00.000Z" });
    expect(readStoredConsent(storage)).toEqual(written);

    clearStoredConsent(storage);
    expect(readStoredConsent(storage)).toBeNull();
  });

  it("handles storage errors gracefully without throwing", () => {
    const broken = {
      getItem: vi.fn(() => {
        throw new Error("blocked");
      }),
      setItem: vi.fn(() => {
        throw new Error("quota");
      }),
      removeItem: vi.fn(() => {
        throw new Error("blocked");
      }),
    };

    expect(readStoredConsent(broken)).toBeNull();
    expect(() => writeStoredConsent("essential", broken, new Date("2026-12-21T00:00:00Z"))).not.toThrow();
    expect(() => clearStoredConsent(broken)).not.toThrow();
    expect(CONSENT_STORAGE_KEY).toBe("sinyalai_cookie_consent_v1");
  });
});
