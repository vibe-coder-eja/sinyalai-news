#!/usr/bin/env node
/**
 * Manual URL Publisher for Sinyal AI News
 * - Takes any HTTPS blog/news URL (even outside sources.json).
 * - Extracts page metadata and content (or uses optional pasted text fallback).
 * - Rewrites, validates, and fact-checks using OpenAI GPT-6 Luna (RSAIN standards).
 * - Saves to src/content/news/<YYYY-MM-DD>/<slug>.md.
 */

import fs from "node:fs";
import path from "node:path";
import { loadLocalEnv } from "./lib/env.mjs";
import { loadExistingArticles, normalizeUrl } from "./lib/dedupe.mjs";
import { getEditorialPriority } from "./lib/relevance.mjs";
import { slugify } from "./lib/slug.mjs";
import { writePublishedArticle, toIsoDate } from "./lib/markdown.mjs";
import { formatDayMonth } from "./lib/text.mjs";
import { generateArticleWithAI } from "./lib/ai-writer.mjs";
import { DEFAULT_MODEL } from "./lib/openai.mjs";
import { prepareUrlArticle } from "./lib/url-article.mjs";

loadLocalEnv();

const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || DEFAULT_MODEL;
const CONTENT_DIR = path.resolve(process.cwd(), "src/content/news");
const SOURCES_PATH = path.resolve(process.cwd(), "scripts/sources.json");

const args = process.argv.slice(2);
const readArg = (name) => {
  const prefix = `--${name}=`;
  const hit = args.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : "";
};

const positionalUrl = args.find((a) => !a.startsWith("--") && /^https?:\/\//i.test(a)) || "";
const targetUrl = (readArg("url") || process.env.PUBLISH_URL || positionalUrl).trim();
const companyOverride = (readArg("company") || process.env.PUBLISH_COMPANY || "").trim();
const dateOverride = (readArg("date") || process.env.PUBLISH_DATE || "").trim();
const textFile = readArg("text-file");
const pastedText = (
  (textFile && fs.existsSync(textFile) ? fs.readFileSync(textFile, "utf-8") : "") ||
  readArg("text") ||
  process.env.PUBLISH_TEXT ||
  ""
).trim();
const dryRun = args.includes("--dry-run") || process.env.DRY_RUN === "true";
const force = args.includes("--force") || process.env.PUBLISH_FORCE === "true";

async function main() {
  if (!targetUrl) {
    console.error("\n❌ Error: URL wajib diisi (--url=\"https://...\" atau env PUBLISH_URL).\n");
    process.exit(1);
  }
  if (!API_KEY) {
    console.error("\n❌ Error: OPENAI_API_KEY tidak ditemukan.\n");
    process.exit(1);
  }

  const sources = fs.existsSync(SOURCES_PATH)
    ? JSON.parse(fs.readFileSync(SOURCES_PATH, "utf-8")).sources || []
    : [];

  const { sources: existingUrls } = await loadExistingArticles(CONTENT_DIR);
  const norm = normalizeUrl(targetUrl);
  if (!force && norm && existingUrls.has(norm)) {
    console.error(`\n⚠️ URL ini sudah pernah diterbitkan: ${targetUrl}`);
    console.error(`Gunakan --force jika tetap ingin memproses ulang.\n`);
    process.exit(1);
  }

  console.log(`\n======================================================`);
  console.log(`📰 Sinyal AI News — Terbit Manual dari URL`);
  console.log(`======================================================`);
  console.log(`URL: ${targetUrl}`);
  console.log(`Model: ${MODEL}`);
  console.log(`Dry run: ${dryRun ? "YA (tidak menyimpan file)" : "TIDAK (publikasi langsung)"}`);

  const prepared = await prepareUrlArticle({
    url: targetUrl,
    company: companyOverride,
    date: dateOverride,
    pastedText,
    sources,
  });

  if (!force) {
    const normFinal = normalizeUrl(prepared.sourceUrl);
    if (normFinal && existingUrls.has(normFinal)) {
      console.error(`\n⚠️ URL tujuan setelah redirect sudah pernah diterbitkan: ${prepared.sourceUrl}\n`);
      process.exit(1);
    }
  }

  console.log(`Perusahaan: ${prepared.company}`);
  console.log(`Judul Asli: ${prepared.title}`);
  console.log(`Tanggal Rilis: ${toIsoDate(prepared.publishedAt)}${prepared.dateMissing ? " (fallback hari ini)" : ""}`);
  console.log(`Konteks Halaman: ${prepared.sourceText.length} karakter`);

  const priority = getEditorialPriority({ title: prepared.title, summary: prepared.summary });
  const now = new Date();
  const publishedDate = prepared.publishedAt.getTime() > now.getTime() ? now : prepared.publishedAt;

  console.log(`\n🧠 Menulis dan memeriksa fakta dengan ${MODEL}...`);
  const aiArticle = await generateArticleWithAI({
    title: prepared.title,
    summary: prepared.summary,
    company: prepared.company,
    sourceUrl: prepared.sourceUrl,
    sourceText: prepared.sourceText,
    releaseDate: formatDayMonth(publishedDate),
    editionFocus: "Artikel pilihan redaksi dari tautan langsung: tulis padat, jelas, dan informatif.",
    apiKey: API_KEY,
    model: MODEL,
    factCheck: true,
  });

  const slug = slugify(aiArticle.title);
  const result = await writePublishedArticle({
    outDir: CONTENT_DIR,
    dateFolder: toIsoDate(publishedDate),
    slug,
    title: aiArticle.title,
    summary: aiArticle.summary,
    company: prepared.company,
    source: prepared.sourceUrl,
    author: "Redaktur Sinyal AI News (RSAIN)",
    publishedAt: publishedDate,
    sitePublishedAt: new Date(),
    body: aiArticle.body,
    sourceTitle: prepared.title,
    categories: priority.categories,
    dryRun,
  });

  console.log(
    dryRun
      ? `\n✅ Lolos validasi & fact-check (dry run, tidak disimpan): ${result.outPath}`
      : `\n✅ Berhasil diterbitkan: ${result.outPath}`,
  );
  if (dryRun) {
    console.log(`\n----- ${result.outPath} -----\n${result.markdown}\n----- selesai -----\n`);
  }
}

main().catch((err) => {
  console.error(`\n❌ Gagal menerbitkan dari URL: ${err.message}\n`);
  process.exit(1);
});
