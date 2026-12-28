#!/usr/bin/env node
/**
 * Automated News Generator for Sinyal AI News
 * - Fetches official AI releases from configured sources (OpenAI, Anthropic, Google, Microsoft, NVIDIA, xAI).
 * - Applies AI relevance filtering and cross-article deduplication.
 * - Rewrites signals into Indonesian straight-news articles (inverted pyramid, source by line,
 *   neutral, with relevant background) using OpenAI (GPT-6 Luna). Rules live in lib/ai-writer.mjs.
 * - Authors articles under 'Redaktur Sinyal AI News (RSAIN)'.
 */

import fs from "node:fs";
import path from "node:path";
import { fetchFeed } from "./lib/rss.mjs";
import { fetchHtmlListing } from "./lib/html.mjs";
import { fetchUpdates } from "./lib/updates.mjs";
import { selectActiveSources, fetchSourceItems } from "./lib/sources.mjs";
import { releaseSkipReason, isThinGithubRelease, parseGithubReleaseUrl, MIN_RELEASE_NOTES_CHARS } from "./lib/release-tags.mjs";
import { checkRelevance, getEditorialPriority } from "./lib/relevance.mjs";
import { loadExistingArticles, normalizeUrl } from "./lib/dedupe.mjs";
import { slugify } from "./lib/slug.mjs";
import { writePublishedArticle, toIsoDate } from "./lib/markdown.mjs";
import { formatDayMonth } from "./lib/text.mjs";
import { selectEditorialEditionWithAI, isFreshEnough, isToday } from "./lib/editor.mjs";
import { getEdition, getEditionDateWib, resolveEditionByTime, FALLBACK_MAX_AGE_DAYS } from "./lib/editions.mjs";
import { generateArticleWithAI } from "./lib/ai-writer.mjs";
import { ArticleValidationError, FactCheckUnavailableError } from "./lib/validate.mjs";
import { loadLocalEnv } from "./lib/env.mjs";
import { fetchSourceText } from "./lib/source-context.mjs";
import { dateWindow, filterToWindow, withoutArchived } from "./lib/backfill.mjs";

loadLocalEnv();

const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || "gpt-6-luna";
const CONTENT_DIR = path.resolve(process.cwd(), "src/content/news");
const SOURCES_PATH = path.resolve(process.cwd(), "scripts/sources.json");

// CLI arguments parsing
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const sourceFilter = args.find((a) => a.startsWith("--source="))?.split("=")[1];
// Default quota: 3 articles per edition (Pagi: 3, Malam: 3)
const editionQuota = parseInt(args.find((a) => a.startsWith("--limit="))?.split("=")[1] || "3", 10);

// Mode reset konten: --ignore-archived mengabaikan arsip lama saat dedupe (sumber yang sama boleh
// ditulis ulang); --for-date=YYYY-MM-DD hanya memilih rilis sumber pada hari UTC itu.
const ignoreArchived = args.includes("--ignore-archived");
const forDate = args.find((a) => a.startsWith("--for-date="))?.split("=")[1];

// Determine broadcast edition (Pagi: 10:35 WIB, Malam: 22:05 WIB). Nama edisi sebaiknya dikirim
// eksplisit oleh pemicu; tanpa itu ditebak dari jam WIB karena run terjadwal GitHub bisa molor.
const runStartedAt = new Date();
const edition = args.find((a) => a.startsWith("--edition="))?.split("=")[1] || (forDate ? "pagi" : resolveEditionByTime(runStartedAt));
const editionProfile = getEdition(edition);
const editionLabel = editionProfile.label;
const editionDate = args.find((a) => a.startsWith("--edition-date="))?.split("=")[1]
  || getEditionDateWib(runStartedAt, editionProfile.id);
// Batas usia rilis: --max-age-days menimpa batas milik edisi.
const maxAgeDaysArg = args.find((a) => a.startsWith("--max-age-days="))?.split("=")[1];
const maxAgeDays = maxAgeDaysArg ? parseInt(maxAgeDaysArg, 10) : editionProfile.maxAgeDays;

/**
 * Tulis hasil run ke $GITHUB_OUTPUT untuk laporan kuota dan ringkasan Actions.
 */
function reportOutputs(outputs) {
  const file = process.env.GITHUB_OUTPUT;
  if (!file) return;
  const lines = Object.entries(outputs).map(([name, value]) => `${name}=${value}\n`);
  fs.appendFileSync(file, lines.join(""));
}

async function main() {
  console.log(`\n======================================================`);
  console.log(`🤖 Sinyal AI News — Pemimpin Redaksi (${editionLabel})`);
  console.log(`======================================================`);
  console.log(`Model: ${MODEL}`);
  console.log(`Target Direktori: ${CONTENT_DIR}`);
  console.log(`Target Kuota Tayang: ${editionQuota} berita`);
  console.log(`Fokus edisi: ${editionProfile.focus}`);
  console.log(`Batas usia rilis: ${maxAgeDays} hari (tanggal tayang mengikuti tanggal sumber)`);
  if (forDate) console.log(`Jendela tanggal sumber: ${forDate} (hari UTC)`);
  if (ignoreArchived) console.log(`Mode reset: arsip lama diabaikan saat dedupe`);
  console.log(`Dry run: ${dryRun ? "YA (tidak menyimpan file)" : "TIDAK (publikasi langsung)"}`);

  if (!API_KEY) {
    console.error(`\n❌ Error: OPENAI_API_KEY tidak ditemukan.`);
    console.error(`Pastikan file .env lokal atau GitHub Repository Secrets telah terpasang.\n`);
    process.exit(1);
  }

  if (!fs.existsSync(SOURCES_PATH)) {
    console.error(`\n❌ Error: File sumber ${SOURCES_PATH} tidak ditemukan.\n`);
    process.exit(1);
  }

  const rawSources = JSON.parse(fs.readFileSync(SOURCES_PATH, "utf-8"));
  let sources = rawSources.sources || [];

  if (sourceFilter) {
    sources = sources.filter((s) => s.id === sourceFilter || s.company.toLowerCase() === sourceFilter.toLowerCase());
  }

  // Load existing published URLs for deduplication
  const loaded = await loadExistingArticles(CONTENT_DIR);
  const { sources: existingUrls, entries: existingEntries } = ignoreArchived
    ? withoutArchived(loaded, normalizeUrl)
    : loaded;
  console.log(`Terdeteksi ${existingUrls.size} URL rilis resmi yang sudah ada sebelumnya.\n`);

  // 1. Fetch and pool candidate signals from all active sources (rss + html + updates; page = manual, dilewati)
  const { active: activeSources, skipped: skippedSources } = selectActiveSources(sources);
  console.log(`🔍 Mengumpulkan sinyal rilis dari ${activeSources.length} sumber resmi...`);
  for (const { source, reason } of skippedSources) {
    console.log(`   ⏭️ [${source.id}] dilewati: ${reason}`);
  }
  const allFeedItems = [];
  const failedFeeds = [];

  for (const src of activeSources) {
    try {
      const feedItems = await fetchSourceItems(src, { fetchFeed, fetchHtmlListing, fetchUpdates }, 15000);
      let relevantCount = 0;
      let prereleaseCount = 0;
      let thinCount = 0;
      for (const item of feedItems) {
        // Tag kandidat/pra-rilis GitHub (rc, beta, abandoned, ...) bukan berita.
        if (releaseSkipReason(item)) {
          prereleaseCount++;
          continue;
        }
        // Rilis GitHub tanpa catatan rilis tidak punya bahan berita; jangan biarkan memakai slot.
        if (isThinGithubRelease(item)) {
          thinCount++;
          continue;
        }
        const relevance = checkRelevance(item, src);
        if (!relevance.keep) continue;
        const priority = getEditorialPriority(item);
        allFeedItems.push({ item, source: src, priority });
        relevantCount++;
      }
      console.log(
        `   • [${src.company}] ${feedItems.length} entri (${relevantCount} sinyal relevan` +
          (prereleaseCount ? `, ${prereleaseCount} kandidat rilis dibuang` : "") +
          (thinCount ? `, ${thinCount} rilis tanpa catatan dibuang` : "") +
          `)`,
      );
    } catch (err) {
      failedFeeds.push(src.id);
      console.warn(`   ⚠️ Gagal menarik feed ${src.id}: ${err.message}`);
    }
  }

  // 2. Chief Editor Selection (Prioritas, Hari Ini > Hari Sebelumnya, Anti-Duplikasi, Diversifikasi)
  const window = forDate ? dateWindow(forDate) : null;
  const referenceDate = window ? window.end : new Date();
  const candidatePool = window ? filterToWindow(allFeedItems, window) : allFeedItems;
  if (window) console.log(`   🗓️ ${candidatePool.length} dari ${allFeedItems.length} sinyal berada di jendela ${forDate}.`);

  // Rentang usia berjenjang: batas edisi dulu, lalu batas cadangan bila kuota belum terpenuhi.
  // Tidak dipakai pada mode jendela tanggal (reset konten) atau saat --max-age-days diberikan eksplisit.
  const ageTiers = [maxAgeDays];
  if (!forDate && !maxAgeDaysArg && FALLBACK_MAX_AGE_DAYS > maxAgeDays) ageTiers.push(FALLBACK_MAX_AGE_DAYS);

  let totalPublished = 0;
  let archivePublished = 0;
  let held = 0;
  const tried = new Set();

  for (const [tierIdx, tierMaxAge] of ageTiers.entries()) {
    const slotsLeft = editionQuota - totalPublished;
    if (slotsLeft <= 0) break;
    if (tierIdx > 0) {
      console.log(`\n🔁 Kuota belum terpenuhi (${totalPublished} dari ${editionQuota}). Mencari rilis cadangan hingga ${tierMaxAge} hari...`);
    }

    const selectedArticles = await selectEditorialEditionWithAI({
      allFeedItems: candidatePool,
      existingUrls,
      // Ambil kandidat cadangan: yang gagal validasi/konteks tipis digantikan kandidat berikutnya.
      limit: slotsLeft * 2,
      referenceDate,
      maxAgeDays: tierMaxAge,
      edition: editionProfile,
      existingEntries,
      apiKey: API_KEY,
      model: MODEL,
      onCuratorFallback: (err) => {
        console.warn(`   ⚠️ Kurator AI dilewati, memakai urutan skor aturan (${err.message}).`);
      },
      onSkip: ({ reason, candidate, match }) => {
        console.log(
          `   ⏭️ Dilewati (${reason}): "${candidate.item.title}"` +
            (match ? ` mirip dengan "${match.label}" (kecocokan ${Math.round(match.score * 100)}%, kata: ${match.shared.join(", ")})` : ""),
        );
      },
    });

    console.log(`\n📋 Hasil Kurasi Pemimpin Redaksi (${selectedArticles.length} kandidat untuk ${slotsLeft} slot tayang, usia maks ${tierMaxAge} hari):`);
    if (selectedArticles.length === 0) {
      console.log(`   ℹ️ Tidak ada rilis baru yang layak tayang pada rentang ini.`);
      continue;
    }

    selectedArticles.forEach((cand, idx) => {
      const isCurToday = isToday(cand.item.publishedAt);
      const tag = cand.priority.categories.join(", ");
      console.log(`   ${idx + 1}. [${isCurToday ? "HARI INI" : "HARI SEBELUMNYA"} | ${cand.source.company} | ${tag} (Skor: ${cand.priority.priorityScore}, efektif: ${cand.effectiveScore})]:`);
      console.log(`      "${cand.item.title}"`);
      if (cand.aiReason) console.log(`      Alasan Kurator AI: ${cand.aiReason}`);
      console.log(`      Sumber: ${cand.item.link}`);
    });

    // 3. Process and write only the chosen articles (strictly saving API tokens)
    console.log(`\n✍️ Memulai penulisan berita dengan AI (Maksimal ${selectedArticles.length} artikel)...`);

    for (const candidate of selectedArticles) {
      if (totalPublished >= editionQuota) break;
      const { item, source: src, normUrl, priority } = candidate;
      // Kandidat yang gagal tidak dicoba ulang pada jenjang berikutnya.
      existingUrls.add(normUrl);
      tried.add(normUrl);
      console.log(`\n   🧠 Menjalankan AI rewrite (Humanizer & Redaktur RSAIN) untuk [${src.company}]: "${item.title}"...`);

      try {
        const sourceText = await fetchSourceText(item.link);
        console.log(
          `      📄 Konteks: halaman sumber ${sourceText.length} karakter, cuplikan feed ${(item.summary || "").length} karakter`,
        );
        // Rilis GitHub hanya layak bila feed memuat catatan rilis; halaman GitHub penuh teks antarmuka.
        const hasEnoughContext = parseGithubReleaseUrl(item.link)
          ? (item.summary || "").length >= MIN_RELEASE_NOTES_CHARS
          : sourceText.length >= 300 || (item.summary || "").length >= 120;
        if (!hasEnoughContext) {
          console.warn(`      ⏭️ Dilewati: konteks sumber terlalu tipis, berisiko halusinasi.`);
          continue;
        }

        // Tanggal tayang mengikuti tanggal rilis sumber (tidak pernah di masa depan).
        const now = new Date();
        const sourceDate = item.publishedAt;
        const publishedDate = sourceDate.getTime() > now.getTime() ? now : sourceDate;

        const aiArticle = await generateArticleWithAI({
          title: item.title,
          summary: item.summary || "",
          company: src.company,
          sourceUrl: item.link,
          sourceText,
          // Atribusi sumber di isi artikel memakai tanggal ini (dd/mm).
          releaseDate: formatDayMonth(publishedDate),
          editionFocus: editionProfile.writerFocus,
          apiKey: API_KEY,
          model: MODEL,
          factCheck: true,
        });

        // Judul sudah memuat nama perusahaan (divalidasi), jadi slug cukup dari judul.
        const slug = slugify(aiArticle.title);

        const fromReleaseArchive = tierIdx > 0 && !isFreshEnough(sourceDate, referenceDate, maxAgeDays);
        const result = await writePublishedArticle({
          outDir: CONTENT_DIR,
          dateFolder: toIsoDate(publishedDate),
          slug,
          title: aiArticle.title,
          summary: aiArticle.summary,
          company: src.company,
          source: item.link,
          author: "Redaktur Sinyal AI News (RSAIN)",
          publishedAt: publishedDate,
          ...(!forDate && {
            sitePublishedAt: new Date(),
            edition: { date: editionDate, name: editionProfile.id },
            fromReleaseArchive,
          }),
          body: aiArticle.body,
          sourceTitle: item.title,
          categories: priority.categories,
          dryRun,
        });

        console.log(
          dryRun
            ? `      ✅ Lolos validasi (dry run, tidak disimpan): ${result.outPath}`
            : `      ✅ Berhasil diterbitkan: ${result.outPath}`,
        );
        if (dryRun) {
          // Tampilkan hasil tulisan agar redaksi bisa menilai gaya dan isinya tanpa menerbitkan.
          console.log(`\n----- ${result.outPath} -----\n${result.markdown}\n----- selesai -----\n`);
        }
        // Artikel baru ikut menjadi pembanding topik pada jenjang berikutnya.
        existingEntries.push({
          title: aiArticle.title,
          sourceTitle: item.title,
          company: src.company,
          source: item.link,
          publishedAt: publishedDate,
          draft: false,
          archived: false,
          categories: priority.categories,
        });
        totalPublished++;
        if (fromReleaseArchive) archivePublished++;
      } catch (err) {
        if (err instanceof ArticleValidationError || err instanceof FactCheckUnavailableError) held++;
        console.error(`      ❌ Gagal memproses artikel "${item.title}": ${err.message}`);
      }
    }
  }

  if (totalPublished < editionQuota) {
    // Anotasi ::warning:: tampil di ringkasan run GitHub Actions.
    console.log(`::warning title=Kuota edisi belum terpenuhi::${editionLabel}: ${totalPublished} dari ${editionQuota} berita tayang.`);
  }
  reportOutputs({
    published: totalPublished,
    quota: editionQuota,
    label: editionLabel,
    tried: tried.size,
    fresh: totalPublished - archivePublished,
    archive: archivePublished,
    held,
    feed_total: activeSources.length,
    feed_failed: failedFeeds.length,
    failed_feeds: failedFeeds.join(", ").replace(/[\r\n]/g, " "),
  });

  console.log(`\n======================================================`);
  console.log(`🎉 Selesai! Total ${totalPublished} berita resmi berhasil diproduksi untuk ${editionLabel}.`);
  console.log(`======================================================\n`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
