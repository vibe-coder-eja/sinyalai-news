import { truncateAtWord } from "./text.mjs";
import { isSecureUrl, readBodyWithLimit } from "./rss.mjs";

const MAX_SUMMARY_LENGTH = 400;
const FETCH_TIMEOUT_MS = 20000;
const MAX_RESPONSE_SIZE = 5 * 1024 * 1024; // 5MB

const MONTHS = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

/**
 * Parser halaman daftar rilis (HTML) tanpa dependency.
 * Pola yang dikenali: tiap artikel adalah `<a href>` yang membungkus `<time>`,
 * judul (heading `<h1-6>` atau elemen ber-class "title"), dan opsional `<p>` ringkasan.
 */

/**
 * @param {string} value
 */
function decodeHtml(value) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, num) =>
      String.fromCodePoint(Number.parseInt(num, 10)),
    )
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Terima ISO ("2026-10-07", "2026-10-07T10:00:00Z") atau "Oct 7, 2026" / "7 October 2026".
 * Tanggal tanpa zona dibaca sebagai UTC agar hasil tidak bergantung zona waktu mesin.
 * @param {string} raw
 * @returns {Date | null}
 */
export function parseListingDate(raw) {
  const text = (raw || "").trim();
  if (!text) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const d = new Date(`${text}T00:00:00Z`);
    return Number.isNaN(d.valueOf()) ? null : d;
  }
  if (/^\d{4}-\d{2}-\d{2}T/.test(text)) {
    // Waktu tanpa zona (mis. "2026-10-12T09:00:00") dibaca UTC agar tidak bergantung zona mesin.
    const zoned = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(text);
    const d = new Date(zoned ? text : `${text}Z`);
    return Number.isNaN(d.valueOf()) ? null : d;
  }

  const named =
    text.match(/([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/) ||
    text.match(/(\d{1,2})\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})/);
  if (!named) return null;

  const dayFirst = /^\d/.test(named[1]);
  const monthName = (dayFirst ? named[2] : named[1]).slice(0, 3).toLowerCase();
  const day = Number(dayFirst ? named[1] : named[2]);
  const year = Number(named[3]);
  const month = MONTHS[monthName];
  if (month === undefined) return null;

  const d = new Date(Date.UTC(year, month, day));
  return Number.isNaN(d.valueOf()) ? null : d;
}

/**
 * @param {string} inner
 */
function extractTitle(inner) {
  const heading = inner.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i);
  if (heading) return decodeHtml(heading[1]);

  const titled = inner.match(
    /<(span|div|p)\b[^>]*class="[^"]*[Tt]itle[^"]*"[^>]*>([\s\S]*?)<\/\1>/,
  );
  return titled ? decodeHtml(titled[2]) : "";
}

/**
 * Tanggal tanpa <time>: elemen `<span>`/`<p>`/`<div>` yang seluruh teksnya berupa tanggal
 * ("September 10, 2026"). Mengembalikan bentuk yang sama dengan hasil match <time>.
 * @param {string} anchor
 * @returns {RegExpMatchArray | null}
 */
function matchPlainDate(anchor) {
  for (const m of anchor.matchAll(/<(span|p|div)\b[^>]*>([^<]{6,40})<\/\1>/gi)) {
    const text = decodeHtml(m[2]);
    if (parseListingDate(text) && text.length <= 30) return ["", "", text];
  }
  return null;
}

/**
 * Ringkasan: `<p>` pertama untuk pola <time>; bila ada beberapa `<p>`
 * (mis. label + tanggal + ringkasan), ambil yang terpanjang yang bukan baris tanggal.
 * @param {string} anchor
 */
function extractSummary(anchor) {
  const texts = [...anchor.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => decodeHtml(m[1]));
  if (texts.length <= 1) return texts[0] || "";
  return texts.reduce((best, t) => (t.length > best.length ? t : best), "");
}

/**
 * @param {string} html
 * @param {string} baseUrl
 * @returns {{ title: string, link: string, publishedAt: Date | null, summary: string }[]}
 */
export function parseListing(html, baseUrl) {
  const anchors = html.match(/<a\b[^>]*\bhref="[^"]*"[^>]*>[\s\S]*?<\/a>/gi) || [];
  /** @type {Map<string, { title: string, link: string, publishedAt: Date | null, summary: string }>} */
  const byLink = new Map();

  for (const anchor of anchors) {
    const time =
      anchor.match(/<time\b([^>]*)>([\s\S]*?)<\/time>/i) || matchPlainDate(anchor);
    if (!time) continue;

    const href = anchor.match(/\bhref="([^"]*)"/i)?.[1];
    if (!href) continue;

    let link;
    try {
      link = new URL(decodeHtml(href), baseUrl).toString();
    } catch {
      continue;
    }
    if (!isSecureUrl(link)) continue;

    const title = extractTitle(anchor);
    if (!title) continue;

    const datetime = time[1].match(/\bdatetime="([^"]*)"/i)?.[1];
    const publishedAt =
      parseListingDate(datetime || "") || parseListingDate(decodeHtml(time[2]));

    const summary = truncateAtWord(extractSummary(anchor), MAX_SUMMARY_LENGTH);

    // Artikel yang sama bisa muncul di blok unggulan dan daftar; pertahankan yang berringkasan.
    const existing = byLink.get(link);
    if (!existing || (!existing.summary && summary)) {
      byLink.set(link, { title, link, publishedAt, summary });
    }
  }

  if (byLink.size === 0) {
    for (const item of parseArticleBlocks(html, baseUrl)) byLink.set(item.link, item);
    for (const item of parseHeadingTimeCards(html, baseUrl)) {
      const existing = byLink.get(item.link);
      if (!existing || (!existing.summary && item.summary)) {
        byLink.set(item.link, item);
      }
    }
  }
  if (byLink.size === 0) {
    for (const item of parseOverlayCards(html, baseUrl)) byLink.set(item.link, item);
  }
  if (byLink.size === 0) {
    for (const item of parseStandaloneLinkCards(html, baseUrl)) byLink.set(item.link, item);
  }
  if (byLink.size === 0) {
    for (const item of parseNextRscPosts(html, baseUrl)) {
      const existing = byLink.get(item.link);
      if (!existing || (!existing.summary && item.summary)) {
        byLink.set(item.link, item);
      }
    }
  }

  return [...byLink.values()];
}

/**
 * Ekstrak URL & judul dari tautan artikel di dalam fragmen HTML.
 * Mengutamakan tautan yang berpasangan dengan heading (`<a><h*>...</h*></a>` atau
 * `<h*><a ...>...</a></h*>`), sehingga tautan kategori sebelum judul (mis. Anthropic)
 * tidak tertangkap keliru.
 * @param {string} block
 * @param {string} baseUrl
 * @param {boolean} [requireHeadingLink=false]
 * @returns {{ link: string, title: string } | null}
 */
function extractArticleLinkAndTitle(block, baseUrl, requireHeadingLink = false) {
  const resolveLink = (rawHref) => {
    try {
      const url = new URL(decodeHtml(rawHref), baseUrl).toString();
      return isSecureUrl(url) ? url : "";
    } catch {
      return "";
    }
  };

  for (const m of block.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>((?:(?!<\/a>)[\s\S])*?)<\/a>/gi)) {
    const heading = m[2].match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i);
    if (!heading) continue;
    const link = resolveLink(m[1]);
    const title = decodeHtml(heading[1]);
    if (link && title) return { link, title };
  }

  for (const m of block.matchAll(/<h[1-6][^>]*>((?:(?!<\/h[1-6]>)[\s\S])*?)<\/h[1-6]>/gi)) {
    const a = m[1].match(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/i);
    if (!a) continue;
    const link = resolveLink(a[1]);
    const title = decodeHtml(a[2]);
    if (link && title) return { link, title };
  }

  if (requireHeadingLink) return null;

  const anchor = block.match(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/i);
  if (!anchor) return null;
  const link = resolveLink(anchor[1]);
  const title = extractTitle(block) || decodeHtml(anchor[2]);
  return link && title ? { link, title } : null;
}

/**
 * @param {RegExpMatchArray | null | undefined} timeMatch
 * @returns {Date | null}
 */
function extractTimeDate(timeMatch) {
  if (!timeMatch) return null;
  const datetime = timeMatch[1].match(/\bdatetime="([^"]*)"/i)?.[1];
  return parseListingDate(datetime || "") || parseListingDate(decodeHtml(timeMatch[2]));
}

/**
 * Pola blok `<article>`: tautan judul dan `<time>` bersaudara di dalam satu `<article>`,
 * bukan tautan yang membungkus `<time>` (mis. siaran pers ir.amd.com dan kartu anthropic.com).
 * Hanya membaca `<article>` terdalam agar wrapper `<article>` bersarang tidak menelan judul halaman.
 * @param {string} html
 * @param {string} baseUrl
 */
function parseArticleBlocks(html, baseUrl) {
  const items = [];
  for (const match of html.matchAll(/<article\b[^>]*>((?:(?!<article\b)[\s\S])*?)<\/article>/gi)) {
    const block = match[1];
    const publishedAt = extractTimeDate(block.match(/<time\b([^>]*)>([\s\S]*?)<\/time>/i));
    if (!publishedAt) continue;

    const extracted = extractArticleLinkAndTitle(block, baseUrl, false);
    if (!extracted) continue;

    items.push({
      title: extracted.title,
      link: extracted.link,
      publishedAt,
      summary: truncateAtWord(extractSummary(block), MAX_SUMMARY_LENGTH),
    });
  }
  return items;
}

/**
 * Pola kartu/baris daftar modern tanpa membungkus `<time>` di dalam `<a>` dan kadang di luar `<article>`
 * (mis. carousel dan baris daftar berita anthropic.com/news): pasangan `<a>`+`<h[2-6]>` dengan `<time>`
 * di dekatnya sebelum/sesudah kartu.
 * @param {string} html
 * @param {string} baseUrl
 */
function parseHeadingTimeCards(html, baseUrl) {
  const items = [];
  const headingLinks = [];
  const pattern =
    /<a\b[^>]*\bhref="([^"]*)"[^>]*>(?:(?!<\/a>)[\s\S])*?<h[2-6][^>]*>(?:(?!<\/h[2-6]>)[\s\S])*?<\/h[2-6]>(?:(?!<\/a>)[\s\S])*?<\/a>|<h[2-6][^>]*>(?:(?!<\/h[2-6]>)[\s\S])*?<a\b[^>]*\bhref="([^"]*)"[^>]*>(?:(?!<\/a>)[\s\S])*?<\/a>(?:(?!<\/h[2-6]>)[\s\S])*?<\/h[2-6]>/gi;

  for (const m of html.matchAll(pattern)) {
    headingLinks.push({ index: m.index, end: m.index + m[0].length, html: m[0] });
  }

  for (let i = 0; i < headingLinks.length; i++) {
    const cur = headingLinks[i];
    const extracted = extractArticleLinkAndTitle(cur.html, baseUrl, true);
    if (!extracted) continue;

    const prevEnd = i > 0 ? headingLinks[i - 1].end : 0;
    const nextStart = i + 1 < headingLinks.length ? headingLinks[i + 1].index : html.length;
    const before = html.slice(Math.max(prevEnd, cur.index - 800), cur.index);
    const after = html.slice(cur.end, Math.min(nextStart, cur.end + 1500));

    // Prioritaskan <time> di bagian setelah judul (baris daftar), lalu sebelum judul (header kartu).
    const afterTimes = [...after.matchAll(/<time\b([^>]*)>([\s\S]*?)<\/time>/gi)];
    const beforeTimes = [...before.matchAll(/<time\b([^>]*)>([\s\S]*?)<\/time>/gi)];
    const publishedAt = extractTimeDate(afterTimes[0] || beforeTimes[beforeTimes.length - 1]);
    if (!publishedAt) continue;

    const summary = truncateAtWord(
      extractSummary(cur.html) || extractSummary(after),
      MAX_SUMMARY_LENGTH,
    );
    items.push({ title: extracted.title, link: extracted.link, publishedAt, summary });
  }

  return items;
}

/**
 * Pola kartu dengan "stretched link": `<a href aria-label="Judul"></a>` kosong
 * (overlay), lalu elemen ber-class "date" sebagai saudaranya.
 * Dipakai bila pola `<a><time>` tidak menemukan apa pun (mis. kimi.ai/blog).
 * @param {string} html
 * @param {string} baseUrl
 */
function parseOverlayCards(html, baseUrl) {
  const items = [];
  const overlay = /<a\b[^>]*\bhref="([^"]*)"[^>]*\baria-label="([^"]*)"[^>]*>\s*<\/a>/gi;
  const starts = [...html.matchAll(overlay)];

  starts.forEach((match, i) => {
    const chunk = html.slice(
      match.index + match[0].length,
      starts[i + 1]?.index ?? match.index + match[0].length + 3000,
    );
    const date = chunk.match(/<(\w+)\b[^>]*class="[^"]*\bdate\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/i);
    if (!date) return;

    let link;
    try {
      link = new URL(decodeHtml(match[1]), baseUrl).toString();
    } catch {
      return;
    }
    const title = decodeHtml(match[2]);
    if (!title || !isSecureUrl(link)) return;

    items.push({
      title,
      link,
      publishedAt: parseListingDate(decodeHtml(date[2])),
      summary: "",
    });
  });

  return items;
}

/**
 * Pola kartu dengan tautan "Learn More" yang berdiri sendiri (mis. ai.meta.com/blog): judul
 * (`<h1-6>`) dan tanggal (teks polos "April 08, 2026") ada di kartu tepat SEBELUM tautan,
 * bukan di dalamnya. Hanya tautan di bawah jalur halaman daftar (`/blog/<slug>/`) yang dihitung.
 * Dipakai bila pola `<a><time>` dan overlay tidak menemukan apa pun.
 * @param {string} html
 * @param {string} baseUrl
 */
function parseStandaloneLinkCards(html, baseUrl) {
  let base;
  try {
    base = new URL(baseUrl);
  } catch {
    return [];
  }
  const basePath = base.pathname.endsWith("/") ? base.pathname : `${base.pathname}/`;

  const items = [];
  const seen = new Set();
  let prevEnd = 0;

  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/gi)) {
    let link;
    try {
      const url = new URL(decodeHtml(match[1]), base);
      if (url.origin !== base.origin) continue;
      if (!url.pathname.startsWith(basePath) || url.pathname === basePath) continue;
      url.search = "";
      url.hash = "";
      link = url.toString();
    } catch {
      continue;
    }
    if (!isSecureUrl(link)) continue;

    // Kartu = teks sejak tautan artikel sebelumnya (dibatasi 4000 karakter).
    const chunk = html.slice(Math.max(prevEnd, match.index - 4000), match.index);
    prevEnd = match.index + match[0].length;
    if (seen.has(link)) continue;

    const headings = [...chunk.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)];
    const title = headings.length ? decodeHtml(headings[headings.length - 1][1]) : "";
    let publishedAt = null;
    for (const m of chunk.matchAll(/<(?:p|span|div)\b[^>]*>([^<]{6,40})<\/(?:p|span|div)>/gi)) {
      const text = decodeHtml(m[1]);
      const d = text.length <= 30 ? parseListingDate(text) : null;
      if (d) publishedAt = d;
    }
    if (!title || !publishedAt) continue;

    seen.add(link);
    items.push({ title, link, publishedAt, summary: "" });
  }

  return items;
}

/**
 * Ekstrak string payload dari chunk `self.__next_f.push([1,"..."])` secara linear
 * agar aman terhadap string besar tanpa risiko regex backtracking.
 * @param {string} html
 * @returns {string[]}
 */
function extractNextFlightChunks(html) {
  const chunks = [];
  const prefix = "self.__next_f.push([1,";
  let pos = 0;

  while ((pos = html.indexOf(prefix, pos)) !== -1) {
    let strStart = pos + prefix.length;
    while (strStart < html.length && /\s/.test(html[strStart])) strStart++;
    if (html[strStart] !== '"') {
      pos = strStart;
      continue;
    }

    let i = strStart + 1;
    let escaped = false;
    while (i < html.length) {
      const ch = html[i];
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        try {
          const parsed = JSON.parse(html.slice(strStart, i + 1));
          if (typeof parsed === "string") chunks.push(parsed);
        } catch {
          /* abaikan chunk flight yang tidak valid */
        }
        break;
      }
      i++;
    }
    pos = i + 1;
  }

  return chunks;
}

/**
 * Pola halaman Next.js App Router (RSC) yang menyimpan daftar artikel beserta tanggal
 * (`creation_time`) di payload `self.__next_f.push(...)` alih-alih di DOM kartu (mis. dev.meta.ai/resources/blog).
 * @param {string} html
 * @param {string} baseUrl
 */
function parseNextRscPosts(html, baseUrl) {
  const chunks = extractNextFlightChunks(html);
  if (chunks.length === 0) return [];

  const payload = chunks.join("");
  const marker = '"collection":"blog"';
  const items = [];
  let idx = 0;

  while ((idx = payload.indexOf(marker, idx)) !== -1) {
    let start = idx;
    while (start >= 0 && payload[start] !== "{") start--;
    if (start < 0) {
      idx += marker.length;
      continue;
    }

    let depth = 0;
    let inStr = false;
    let escaped = false;
    let end = -1;

    for (let i = start; i < payload.length; i++) {
      const ch = payload[i];
      if (inStr) {
        if (escaped) escaped = false;
        else if (ch === "\\") escaped = true;
        else if (ch === '"') inStr = false;
      } else {
        if (ch === '"') inStr = true;
        else if (ch === "{") depth++;
        else if (ch === "}") {
          depth--;
          if (depth === 0) {
            end = i + 1;
            break;
          }
        }
      }
    }

    if (end === -1) {
      idx += marker.length;
      continue;
    }

    idx = end;
    let obj;
    try {
      obj = JSON.parse(payload.slice(start, end));
    } catch {
      continue;
    }

    if (
      typeof obj.title !== "string" ||
      typeof obj.portal_href !== "string" ||
      !Number.isFinite(obj.creation_time)
    ) {
      continue;
    }

    let link;
    try {
      link = new URL(obj.portal_href, baseUrl).toString();
    } catch {
      continue;
    }
    if (!isSecureUrl(link)) continue;

    const ms = obj.creation_time > 1e12 ? obj.creation_time : obj.creation_time * 1000;
    const publishedAt = new Date(ms);
    if (Number.isNaN(publishedAt.valueOf())) continue;

    const title = obj.title.replace(/\s+/g, " ").trim();
    if (!title) continue;

    const rawDesc = typeof obj.description === "string" ? obj.description : "";
    const summary = truncateAtWord(rawDesc.replace(/\s+/g, " ").trim(), MAX_SUMMARY_LENGTH);

    items.push({ title, link, publishedAt, summary });
  }

  return items;
}

/**
 * @param {string} url
 * @param {number} [timeoutMs]
 */
export async function fetchHtmlListing(url, timeoutMs = FETCH_TIMEOUT_MS) {
  if (!isSecureUrl(url)) {
    throw new Error("URL must use HTTPS and must not contain credentials");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "SinyalAI-Bot/0.1 (+https://sinyalai.xyz/tentang; news draft pipeline)",
        Accept: "text/html, application/xhtml+xml",
      },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }

    if (res.url && !isSecureUrl(res.url)) {
      throw new Error("Page redirected to an insecure URL");
    }

    const html = await readBodyWithLimit(res, MAX_RESPONSE_SIZE);
    const items = parseListing(html, res.url || url);
    if (items.length === 0) {
      throw new Error("Tidak ada artikel terdeteksi; struktur halaman mungkin berubah");
    }
    return items;
  } finally {
    clearTimeout(timer);
  }
}
