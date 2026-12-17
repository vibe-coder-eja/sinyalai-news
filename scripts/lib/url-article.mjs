/**
 * Ekstraksi metadata dan konten artikel dari satu URL bebas (blog/rilis resmi)
 * agar dapat ditulis dan diterbitkan manual tanpa harus terdaftar di sources.json.
 */

import { parseListingDate } from "./html.mjs";
import { fetchHtmlDocument, htmlToContextText, isFetchableUrl, MAX_CONTEXT_CHARS } from "./source-context.mjs";
import { truncateAtWord } from "./text.mjs";

const GENERIC_HOSTS = new Set([
  "github.com",
  "medium.com",
  "substack.com",
  "arxiv.org",
  "huggingface.co",
  "youtube.com",
  "youtu.be",
  "x.com",
  "twitter.com",
]);

function decodeText(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number.parseInt(num, 10)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function readMetaContent(html, names) {
  for (const name of names) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const patterns = [
      new RegExp(`<meta\\b[^>]*\\b(?:property|name)=["']${escaped}["'][^>]*\\bcontent=["']([^"']*)["'][^>]*>`, "i"),
      new RegExp(`<meta\\b[^>]*\\bcontent=["']([^"']*)["'][^>]*\\b(?:property|name)=["']${escaped}["'][^>]*>`, "i"),
    ];
    for (const re of patterns) {
      const m = html.match(re);
      if (m && m[1].trim()) return decodeText(m[1]);
    }
  }
  return "";
}

function stripSiteSuffix(title, siteName) {
  if (!title) return "";
  const cleaned = title.trim();
  const candidates = siteName ? [siteName, "Hugging Face", "GitHub"] : ["Hugging Face", "GitHub"];
  for (const name of candidates) {
    for (const sep of [" | ", " — ", " - ", " :: ", " · "]) {
      const suffix = `${sep}${name}`;
      if (cleaned.toLowerCase().endsWith(suffix.toLowerCase()) && cleaned.length > suffix.length + 6) {
        return cleaned.slice(0, -suffix.length).trim();
      }
    }
  }
  return cleaned;
}

/**
 * Mengubah URL halaman repo Hugging Face atau GitHub menjadi URL raw README.md.
 * @param {string} url
 * @returns {string}
 */
export function resolveRawReadmeUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return "";
  }
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  const parts = parsed.pathname.split("/").filter(Boolean);

  if (host === "huggingface.co") {
    if ((parts[0] === "datasets" || parts[0] === "spaces") && parts.length === 3) {
      return `https://huggingface.co/${parts[0]}/${parts[1]}/${parts[2]}/raw/main/README.md`;
    }
    if (parts.length === 2 && !["models", "datasets", "spaces", "collections", "papers", "blog", "docs"].includes(parts[0])) {
      return `https://huggingface.co/${parts[0]}/${parts[1]}/raw/main/README.md`;
    }
  }

  if (host === "github.com" && parts.length === 2) {
    return `https://raw.githubusercontent.com/${parts[0]}/${parts[1]}/HEAD/README.md`;
  }

  return "";
}

function cleanMarkdownReadme(md, limit = MAX_CONTEXT_CHARS) {
  const withoutYaml = String(md || "").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "");
  const clean = withoutYaml
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\r/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return truncateAtWord(clean, limit);
}

function hostnameLabel(hostname) {
  const host = hostname.toLowerCase().replace(/^www\./, "");
  const parts = host.split(".");
  // Ambil label utama sebelum TLD (mis. blog.cursor.com -> cursor, perplexity.ai -> perplexity)
  const core = parts.length >= 3 && ["co", "com", "org", "net"].includes(parts[parts.length - 2])
    ? parts[parts.length - 3]
    : parts.length >= 2
      ? parts[parts.length - 2]
      : parts[0];
  if (!core) return "AI";
  return core.charAt(0).toUpperCase() + core.slice(1);
}

/**
 * Menebak nama perusahaan dari daftar sumber resmi, `og:site_name`, atau domain URL.
 * @param {string} url
 * @param {Array<{ company?: string, url?: string, home?: string }>} [sources]
 * @param {string} [siteName]
 * @returns {string}
 */
export function inferCompanyFromUrl(url, sources = [], siteName = "") {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return siteName || "AI";
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");

  if (!GENERIC_HOSTS.has(host)) {
    for (const src of sources) {
      for (const candidateUrl of [src.home, src.url]) {
        if (!candidateUrl) continue;
        try {
          const srcHost = new URL(candidateUrl).hostname.toLowerCase().replace(/^www\./, "");
          if (GENERIC_HOSTS.has(srcHost)) continue;
          if (host === srcHost || host.endsWith(`.${srcHost}`) || srcHost.endsWith(`.${host}`)) {
            if (src.company) return src.company;
          }
        } catch {
          // Abaikan URL sumber yang tidak valid
        }
      }
    }
  }

  const cleanSite = (siteName || "").trim();
  if (cleanSite && cleanSite.length <= 40 && !/^(blog|news|home|docs|documentation)$/i.test(cleanSite)) {
    return cleanSite;
  }

  if (host === "github.com") {
    const org = parsed.pathname.split("/").filter(Boolean)[0];
    if (org) return org;
  }

  return hostnameLabel(host);
}

/**
 * Mengekstrak judul, ringkasan, tanggal terbit, siteName, dan teks konten dari HTML halaman.
 * @param {string} html
 * @param {string} url
 */
export function extractPageMetadata(html, url) {
  const siteName = readMetaContent(html, ["og:site_name", "application-name"]);
  const ogTitle = readMetaContent(html, ["og:title", "twitter:title"]);
  const htmlTitle = decodeText(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "");
  const h1Title = decodeText(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || "");
  const rawTitle = ogTitle || h1Title || htmlTitle;
  const title = stripSiteSuffix(rawTitle, siteName);

  const summary = truncateAtWord(
    readMetaContent(html, ["og:description", "description", "twitter:description"]),
    400,
  );

  // Cari tanggal terbit dari meta tags, JSON-LD, dan elemen <time>.
  const dateCandidates = [
    readMetaContent(html, [
      "article:published_time",
      "og:published_time",
      "publish-date",
      "pubdate",
      "date",
      "DC.date.issued",
    ]),
    ...[...html.matchAll(/"datePublished"\s*:\s*"([^"]+)"/gi)].map((m) => m[1]),
    ...[...html.matchAll(/<time\b[^>]*\bdatetime=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]),
    ...[...html.matchAll(/<time\b[^>]*>([\s\S]{4,40}?)<\/time>/gi)].map((m) => decodeText(m[1])),
  ];

  let publishedAt = null;
  for (const rawDate of dateCandidates) {
    const parsed = parseListingDate(rawDate);
    if (parsed) {
      publishedAt = parsed;
      break;
    }
  }

  const sourceText = htmlToContextText(html, MAX_CONTEXT_CHARS);
  return { title, summary, publishedAt, siteName, sourceText, url };
}

/**
 * Mengambil dan menyiapkan bahan berita lengkap dari satu URL bebas.
 * @param {object} params
 * @param {string} params.url
 * @param {string} [params.company]
 * @param {string} [params.date] - YYYY-MM-DD opsional
 * @param {string} [params.pastedText] - Teks rilis cadangan bila situs memblokir fetch otomatis
 * @param {Array<object>} [params.sources]
 * @param {typeof fetchHtmlDocument} [params.fetcher]
 */
export async function prepareUrlArticle({
  url,
  company = "",
  date = "",
  pastedText = "",
  sources = [],
  fetcher = fetchHtmlDocument,
}) {
  if (!isFetchableUrl(url)) {
    throw new Error("URL wajib menggunakan HTTPS yang valid dan bukan alamat lokal/internal.");
  }

  const manualText = truncateAtWord(String(pastedText || "").trim(), MAX_CONTEXT_CHARS);
  let explicitDate = null;
  if (date && date.trim()) {
    explicitDate = parseListingDate(date.trim());
    if (!explicitDate) {
      throw new Error(`Format tanggal tidak valid: "${date}". Gunakan YYYY-MM-DD.`);
    }
  }

  const fetched = await fetcher(url);
  if (!fetched.ok && !manualText) {
    throw new Error(
      `Gagal mengambil halaman (${fetched.error || "unknown error"}). Jika situs memblokir bot, tempel teks beritanya pada input teks cadangan.`,
    );
  }

  const finalUrl = fetched.finalUrl || url;
  const meta = fetched.ok && fetched.html
    ? extractPageMetadata(fetched.html, finalUrl)
    : { title: "", summary: "", publishedAt: null, siteName: "", sourceText: "", url: finalUrl };

  let sourceText = manualText || meta.sourceText;
  if (!manualText) {
    const rawReadmeUrl = resolveRawReadmeUrl(finalUrl);
    if (rawReadmeUrl) {
      const readmeRes = await fetcher(rawReadmeUrl);
      if (readmeRes.ok && readmeRes.html) {
        const readmeText = cleanMarkdownReadme(readmeRes.html);
        if (readmeText.length > sourceText.length) {
          sourceText = readmeText;
        }
      }
    }
  }
  const resolvedCompany = (company || "").trim() || inferCompanyFromUrl(finalUrl, sources, meta.siteName);
  const resolvedDate = explicitDate || meta.publishedAt || new Date();
  const dateMissing = !explicitDate && !meta.publishedAt;

  let title = meta.title;
  if (!title && manualText) {
    const firstLine = manualText.split(/\r?\n/).find((l) => l.trim()) || "";
    title = truncateAtWord(firstLine.trim(), 120);
  }
  if (!title) {
    title = new URL(finalUrl).pathname.split("/").filter(Boolean).pop()?.replace(/[-_]+/g, " ") || "Rilis Resmi";
  }

  const summary = meta.summary || truncateAtWord(sourceText, 240);
  if (sourceText.length < 200 && summary.length < 120) {
    throw new Error("Konten halaman terlalu tipis untuk ditulis menjadi berita tanpa risiko halusinasi.");
  }

  return {
    title,
    summary,
    company: resolvedCompany,
    publishedAt: resolvedDate,
    dateMissing,
    sourceText,
    sourceUrl: finalUrl,
  };
}
