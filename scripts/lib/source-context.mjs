/**
 * Mengambil teks halaman sumber resmi sebagai konteks tambahan untuk penulis AI,
 * agar artikel tidak hanya bertumpu pada judul dan cuplikan feed.
 * Semua kegagalan menghasilkan string kosong (pipeline tetap berjalan dengan cuplikan feed).
 */

import { readBodyWithLimit } from "./rss.mjs";
import { truncateAtWord } from "./text.mjs";

const FETCH_TIMEOUT_MS = 15000;
const MAX_RESPONSE_SIZE = 2 * 1024 * 1024; // 2MB
export const MAX_CONTEXT_CHARS = 6000;

/** Host internal/lokal yang tidak boleh diakses (mitigasi SSRF dari URL feed). */
function isBlockedHost(hostname) {
  const h = hostname.toLowerCase();
  if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal")) return true;
  if (h.includes(":")) return true; // literal IPv6
  const ip = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (ip) return true; // literal IPv4: sumber resmi selalu memakai nama domain
  return false;
}

/**
 * @param {string} value
 */
export function isFetchableUrl(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" && !url.username && !url.password && !isBlockedHost(url.hostname)
    );
  } catch {
    return false;
  }
}

/**
 * @param {string} fragment
 */
function fragmentToText(fragment) {
  return fragment
    .replace(/<(script|style|noscript|svg|nav|header|footer|form|iframe)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<\/(p|div|li|h[1-6]|br|tr)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((l) => l.trim())
    // buang baris pendek (menu, tombol, label) dan sisakan kalimat bermakna
    .filter((l) => l.length >= 40)
    .join("\n");
}

/**
 * Ubah HTML menjadi teks polos ringkas (paragraf utama saja).
 * Mengutamakan <article> terpanjang jika substansial; jika hanya berupa kartu kecil
 * (mis. sidebar koleksi di Hugging Face), jatuh ke <main> atau seluruh dokumen.
 * @param {string} html
 * @param {number} [limit]
 */
export function htmlToContextText(html, limit = MAX_CONTEXT_CHARS) {
  if (typeof html !== "string" || !html) return "";

  const articles = [...html.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/gi)].map((m) =>
    fragmentToText(m[0]),
  );
  const bestArticle = articles.reduce((best, cur) => (cur.length > best.length ? cur : best), "");
  if (bestArticle.length >= 300) {
    return truncateAtWord(bestArticle, limit);
  }

  const mains = [...html.matchAll(/<main\b[^>]*>[\s\S]*?<\/main>/gi)].map((m) =>
    fragmentToText(m[0]),
  );
  const bestMain = mains.reduce((best, cur) => (cur.length > best.length ? cur : best), "");

  let best = bestMain.length >= bestArticle.length ? bestMain : bestArticle;
  if (best.length < 200) {
    const full = fragmentToText(html);
    if (full.length > best.length) best = full;
  }

  return truncateAtWord(best, limit);
}

/**
 * Mengambil HTML halaman HTTPS yang aman (mitigasi SSRF dan batas ukuran).
 * @param {string} url
 * @param {number} [timeoutMs]
 * @returns {Promise<{ ok: boolean, status?: number, finalUrl?: string, html?: string, error?: string }>}
 */
export async function fetchHtmlDocument(url, timeoutMs = FETCH_TIMEOUT_MS) {
  if (!isFetchableUrl(url)) {
    return { ok: false, error: "URL harus HTTPS yang valid dan bukan host lokal/internal" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "SinyalAI-Bot/0.1 (+https://sinyalai.xyz/tentang; news pipeline)",
        Accept: "text/html, application/xhtml+xml",
      },
    });
    if (!res.ok) {
      return { ok: false, status: res.status, error: `HTTP ${res.status} ${res.statusText || ""}`.trim() };
    }
    if (res.url && !isFetchableUrl(res.url)) {
      return { ok: false, error: "Redirect mengarah ke URL tidak aman" };
    }
    const type = res.headers?.get?.("content-type") || "";
    if (type && !/html|xml|text\//i.test(type)) {
      return { ok: false, error: `Tipe konten tidak didukung (${type})` };
    }
    const html = await readBodyWithLimit(res, MAX_RESPONSE_SIZE);
    return { ok: true, status: res.status, finalUrl: res.url || url, html };
  } catch (err) {
    return { ok: false, error: err?.message || "Gagal mengambil halaman" };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * @param {string} url
 * @param {number} [timeoutMs]
 * @returns {Promise<string>} teks konteks, atau "" jika gagal/tidak tersedia
 */
export async function fetchSourceText(url, timeoutMs = FETCH_TIMEOUT_MS) {
  const result = await fetchHtmlDocument(url, timeoutMs);
  return result.ok && result.html ? htmlToContextText(result.html) : "";
}
