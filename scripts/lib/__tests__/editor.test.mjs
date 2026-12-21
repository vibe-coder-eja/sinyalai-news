import { describe, it, expect, vi, afterEach } from "vitest";
import { isFreshEnough, isToday, sortCandidatesByPriority, selectEditorialEdition, computeCategoryShares, effectiveScore, curateCandidatesWithAI, selectEditorialEditionWithAI } from "../editor.mjs";
import { EDITIONS, getEdition, editionBoost, resolveEditionByTime } from "../editions.mjs";

describe("isToday", () => {
  it("detects same ISO calendar date as today", () => {
    const ref = new Date("2026-10-04T10:30:00Z");
    const d = new Date("2026-10-04T02:00:00Z");
    expect(isToday(d, ref)).toBe(true);
  });

  it("handles 24h timezone shift as today", () => {
    const ref = new Date("2026-10-04T03:30:00Z"); // Pagi WIB
    const releaseNightBefore = new Date("2026-10-03T21:00:00Z"); // 6.5 hours earlier in US
    expect(isToday(releaseNightBefore, ref)).toBe(true);
  });

  it("identifies older dates as not today", () => {
    const ref = new Date("2026-10-04T10:30:00Z");
    const d = new Date("2026-10-01T10:00:00Z");
    expect(isToday(d, ref)).toBe(false);
  });

  it("handles null or invalid dates gracefully", () => {
    expect(isToday(null)).toBe(false);
    expect(isToday(new Date("invalid"))).toBe(false);
  });
});

describe("sortCandidatesByPriority", () => {
  it("sorts by priorityScore descending, then by date descending", () => {
    const items = [
      { item: { publishedAt: new Date("2026-10-04T05:00:00Z") }, priority: { priorityScore: 10 } },
      { item: { publishedAt: new Date("2026-10-04T08:00:00Z") }, priority: { priorityScore: 50 } },
      { item: { publishedAt: new Date("2026-10-04T07:00:00Z") }, priority: { priorityScore: 40 } },
      { item: { publishedAt: new Date("2026-10-04T06:00:00Z") }, priority: { priorityScore: 40 } },
    ];

    const sorted = sortCandidatesByPriority(items);
    expect(sorted[0].priority.priorityScore).toBe(50);
    expect(sorted[1].priority.priorityScore).toBe(40);
    expect(sorted[1].item.publishedAt.toISOString()).toBe("2026-10-04T07:00:00.000Z");
    expect(sorted[2].item.publishedAt.toISOString()).toBe("2026-10-04T06:00:00.000Z");
    expect(sorted[3].priority.priorityScore).toBe(10);
  });
});

describe("selectEditorialEdition", () => {
  const refDate = new Date("2026-10-04T10:30:00Z");

  it("selects exactly 3 articles when today has sufficient candidates", () => {
    const candidates = [
      {
        source: { company: "OpenAI" },
        item: { link: "https://openai.com/1", title: "GPT-6 Release", publishedAt: new Date("2026-10-04T08:00:00Z") },
        priority: { priorityScore: 50, categories: ["Rilis Model"] },
      },
      {
        source: { company: "Anthropic" },
        item: { link: "https://anthropic.com/2", title: "Claude Skills", publishedAt: new Date("2026-10-04T07:30:00Z") },
        priority: { priorityScore: 45, categories: ["Fitur & Skills"] },
      },
      {
        source: { company: "Meta" },
        item: { link: "https://meta.com/3", title: "SAM Audio Model", publishedAt: new Date("2026-10-04T07:00:00Z") },
        priority: { priorityScore: 50, categories: ["Rilis Model"] },
      },
      {
        source: { company: "Google" },
        item: { link: "https://google.com/4", title: "General Update", publishedAt: new Date("2026-10-04T06:00:00Z") },
        priority: { priorityScore: 10, categories: ["Standar Publikasi"] },
      },
    ];

    const selected = selectEditorialEdition({
      allFeedItems: candidates,
      existingUrls: new Set(),
      limit: 3,
      referenceDate: refDate,
    });

    expect(selected.length).toBe(3);
    // Should choose the two score 50 and one score 45
    expect(selected.map((s) => s.source.company)).toEqual(["OpenAI", "Meta", "Anthropic"]);
  });

  it("falls back to previous day backlog if today has fewer than 3 releases", () => {
    const candidates = [
      {
        source: { company: "OpenAI" },
        item: { link: "https://openai.com/today-1", title: "Today 1", publishedAt: new Date("2026-10-04T08:00:00Z") },
        priority: { priorityScore: 50, categories: ["Rilis Model"] },
      },
      // Previous days (unreleased backlog)
      {
        source: { company: "Anthropic" },
        item: { link: "https://anthropic.com/prev-1", title: "Prev 1", publishedAt: new Date("2026-10-03T12:00:00Z") },
        priority: { priorityScore: 45, categories: ["Fitur & Skills"] },
      },
      {
        source: { company: "xAI" },
        item: { link: "https://x.ai/prev-2", title: "Prev 2", publishedAt: new Date("2026-10-02T12:00:00Z") },
        priority: { priorityScore: 40, categories: ["Produk Baru"] },
      },
      {
        source: { company: "Google" },
        item: { link: "https://google.com/prev-3", title: "Prev 3", publishedAt: new Date("2026-10-01T12:00:00Z") },
        priority: { priorityScore: 10, categories: ["Standar Publikasi"] },
      },
    ];

    const selected = selectEditorialEdition({
      allFeedItems: candidates,
      existingUrls: new Set(),
      limit: 3,
      referenceDate: refDate,
    });

    expect(selected.length).toBe(3);
    expect(selected[0].item.title).toBe("Today 1");
    expect(selected[1].item.title).toBe("Prev 1");
    expect(selected[2].item.title).toBe("Prev 2");
  });

  it("filters out existing published URLs (anti-duplication)", () => {
    const existingUrls = new Set(["openai.com/already-published"]);

    const candidates = [
      {
        source: { company: "OpenAI" },
        item: { link: "https://openai.com/already-published", title: "Dup", publishedAt: new Date("2026-10-04T08:00:00Z") },
        priority: { priorityScore: 50 },
      },
      {
        source: { company: "Meta" },
        item: { link: "https://meta.com/fresh-release", title: "Fresh", publishedAt: new Date("2026-10-04T08:00:00Z") },
        priority: { priorityScore: 45 },
      },
    ];

    const selected = selectEditorialEdition({
      allFeedItems: candidates,
      existingUrls,
      limit: 3,
      referenceDate: refDate,
    });

    expect(selected.length).toBe(1);
    expect(selected[0].source.company).toBe("Meta");
  });

  it("diversifies companies before taking a second article from the same company", () => {
    const candidates = [
      {
        source: { company: "OpenAI" },
        item: { link: "https://openai.com/1", title: "OpenAI 1", publishedAt: new Date("2026-10-04T08:00:00Z") },
        priority: { priorityScore: 50 },
      },
      {
        source: { company: "OpenAI" },
        item: { link: "https://openai.com/2", title: "OpenAI 2", publishedAt: new Date("2026-10-04T07:00:00Z") },
        priority: { priorityScore: 45 },
      },
      {
        source: { company: "Anthropic" },
        item: { link: "https://anthropic.com/1", title: "Anthropic 1", publishedAt: new Date("2026-10-04T06:00:00Z") },
        priority: { priorityScore: 40 },
      },
      {
        source: { company: "Google" },
        item: { link: "https://google.com/1", title: "Google 1", publishedAt: new Date("2026-10-04T05:00:00Z") },
        priority: { priorityScore: 40 },
      },
    ];

    const selected = selectEditorialEdition({
      allFeedItems: candidates,
      existingUrls: new Set(),
      limit: 3,
      referenceDate: refDate,
    });

    expect(selected.length).toBe(3);
    const companies = selected.map((s) => s.source.company);
    expect(companies).toContain("OpenAI");
    expect(companies).toContain("Anthropic");
    expect(companies).toContain("Google");
  });
});

describe("isFreshEnough", () => {
  const ref = new Date("2026-10-07T03:35:00Z");

  it("accepts releases within 7 days", () => {
    expect(isFreshEnough(new Date("2026-10-01T03:36:00Z"), ref)).toBe(true);
  });

  it("rejects releases older than 7 days", () => {
    expect(isFreshEnough(new Date("2026-09-30T03:34:00Z"), ref)).toBe(false);
  });

  it("rejects missing or invalid dates", () => {
    expect(isFreshEnough(null, ref)).toBe(false);
    expect(isFreshEnough(undefined, ref)).toBe(false);
    expect(isFreshEnough(new Date("invalid"), ref)).toBe(false);
  });

  it("rejects dates far in the future but tolerates small timezone skew", () => {
    expect(isFreshEnough(new Date("2026-10-07T20:00:00Z"), ref)).toBe(true);
    expect(isFreshEnough(new Date("2026-10-10T03:35:00Z"), ref)).toBe(false);
  });

  it("honours a custom maxAgeDays", () => {
    expect(isFreshEnough(new Date("2026-10-03T03:35:00Z"), ref, 3)).toBe(false);
  });
});

describe("selectEditorialEdition freshness", () => {
  const refDate = new Date("2026-10-07T03:35:00Z");
  const make = (company, link, publishedAt) => ({
    source: { company },
    item: { link, title: link, publishedAt },
    priority: { priorityScore: 50 },
  });

  it("drops stale and undated releases (no backlog older than 7 days)", () => {
    const selected = selectEditorialEdition({
      allFeedItems: [
        make("Meta", "https://meta.com/old-llama", new Date("2026-04-05T00:00:00Z")),
        make("OpenAI", "https://openai.com/undated", null),
        make("Google", "https://google.com/fresh", new Date("2026-10-06T12:00:00Z")),
      ],
      existingUrls: new Set(),
      limit: 3,
      referenceDate: refDate,
    });
    expect(selected.map((s) => s.source.company)).toEqual(["Google"]);
  });

  it("treats a release from the last 24h as today (priority bucket)", () => {
    const selected = selectEditorialEdition({
      allFeedItems: [
        make("Anthropic", "https://anthropic.com/backlog", new Date("2026-10-03T00:00:00Z")),
        make("xAI", "https://x.ai/today", new Date("2026-10-06T20:00:00Z")),
      ],
      existingUrls: new Set(),
      limit: 1,
      referenceDate: refDate,
    });
    expect(selected[0].source.company).toBe("xAI");
  });
});


describe("topic de-duplication in selection", () => {
  const ref = new Date("2026-10-08T03:35:00Z");
  const cand = (company, title, link, score, hoursAgo = 3, categories = ["Rilis Model"]) => ({
    source: { company },
    item: { link, title, publishedAt: new Date(ref.getTime() - hoursAgo * 3600 * 1000) },
    priority: { priorityScore: score, categories },
  });

  it("drops a candidate whose topic matches an existing article under a different URL", () => {
    const skipped = [];
    const selected = selectEditorialEdition({
      allFeedItems: [
        cand("Google", "Introducing Gemma 4 12B, a unified multimodal model", "https://deepmind.google/blog/introducing-gemma-4-12b/", 50),
        cand("Meta", "Meta releases Llama 5 Scout", "https://ai.meta.com/blog/llama-5-scout/", 45),
      ],
      existingEntries: [
        { title: "Google Rilis Gemma 4 12B, Model Multimodal Terpadu", sourceTitle: "", company: "Google", source: "https://blog.google/technology/ai/introducing-gemma-4-12b-a-unified-model/", categories: [] },
      ],
      limit: 3,
      referenceDate: ref,
      onSkip: (info) => skipped.push(info),
    });
    expect(selected.map((s) => s.source.company)).toEqual(["Meta"]);
    expect(skipped).toHaveLength(1);
    expect(skipped[0].reason).toBe("topik sama");
    expect(skipped[0].candidate.item.title).toMatch(/Gemma 4 12B/);
  });

  it("keeps only the higher-priority candidate when two feeds carry the same story", () => {
    const selected = selectEditorialEdition({
      allFeedItems: [
        cand("Google", "Gemini 4 Argon: our next era of frontier intelligence", "https://blog.google/technology/ai/gemini-4-argon/", 40),
        cand("Google", "Gemini 4 Argon our next era of frontier intelligence", "https://deepmind.google/blog/gemini-4-argon-our-next-era-of-frontier-intelligence/", 50),
      ],
      limit: 3,
      referenceDate: ref,
    });
    expect(selected).toHaveLength(1);
    expect(selected[0].priority.priorityScore).toBe(50);
  });
});

describe("edition focus and category balance", () => {
  const ref = new Date("2026-10-08T03:35:00Z");
  const cand = (company, title, score, categories) => ({
    source: { company },
    item: { link: `https://${company.toLowerCase()}.com/${title.replace(/\W+/g, "-")}`, title, publishedAt: new Date(ref.getTime() - 3600 * 1000) },
    priority: { priorityScore: score, categories },
  });

  it("gives different editions different boosts", () => {
    expect(getEdition("pagi").id).toBe("pagi");
    expect(getEdition("malam").id).toBe("malam");
    expect(editionBoost(EDITIONS.pagi, ["Rilis Model"])).toBe(10);
    expect(editionBoost(EDITIONS.malam, ["Rilis Model"])).toBe(0);
    expect(editionBoost(EDITIONS.malam, ["Penerapan Industri", "Standar Umum"])).toBe(10);
  });

  it("lets the evening edition prefer a customer story over a slightly higher model release", () => {
    const items = [
      cand("OpenAI", "Alpha model release", 50, ["Rilis Model"]),
      cand("Anthropic", "Customer case study", 45, ["Penerapan Industri"]),
    ];
    const pagi = selectEditorialEdition({ allFeedItems: items, limit: 1, referenceDate: ref, edition: EDITIONS.pagi });
    const malam = selectEditorialEdition({ allFeedItems: items, limit: 1, referenceDate: ref, edition: EDITIONS.malam });
    expect(pagi[0].source.company).toBe("OpenAI");
    expect(malam[0].source.company).toBe("Anthropic");
  });

  it("computes category shares only once enough categorized history exists", () => {
    const at = (day, categories, extra = {}) => ({ categories, publishedAt: new Date(`2026-10-${day}T00:00:00Z`), ...extra });
    expect(computeCategoryShares([at("01", ["Rilis Model"])])).toEqual({});
    const history = [
      at("01", ["Rilis Model"]), at("02", ["Rilis Model"]), at("03", ["Rilis Model"]),
      at("04", ["Rilis Model", "Produk Baru"]), at("05", ["Fitur & Skills"]), at("06", ["Penerapan Industri"]),
      at("07", ["Rilis Model"], { archived: true }),
    ];
    const shares = computeCategoryShares(history);
    expect(shares["Rilis Model"]).toBeCloseTo(4 / 6);
    expect(shares["Produk Baru"]).toBeCloseTo(1 / 6);
  });

  it("lowers the score of a dominant category so other categories can surface", () => {
    const shares = { "Rilis Model": 0.8, "Fitur & Skills": 0.1 };
    const model = effectiveScore({ priorityScore: 50, categories: ["Rilis Model"] }, { shares });
    const feature = effectiveScore({ priorityScore: 45, categories: ["Fitur & Skills"] }, { shares });
    expect(model).toBe(26);
    expect(feature).toBe(42);
    expect(feature).toBeGreaterThan(model);
    expect(effectiveScore({ priorityScore: 50, categories: ["Rilis Model"] }, {})).toBe(50);
  });
});


describe("GitHub release tags in selection", () => {
  const ref = new Date("2026-10-10T03:35:00Z");
  const tagUrl = (tag) => `https://github.com/NousResearch/hermes-agent/releases/tag/${tag}`;
  const cand = (tag) => ({
    source: { company: "Nous Research" },
    item: { link: tagUrl(tag), title: tag, publishedAt: new Date(ref.getTime() - 3600 * 1000) },
    priority: { priorityScore: 10, categories: ["Standar Umum"] },
  });

  it("drops a stable tag whose version already has a published stable article", () => {
    const skipped = [];
    const selected = selectEditorialEdition({
      allFeedItems: [cand("v0.21.7")],
      existingEntries: [{ title: "Nous Research Rilis Hermes Agent 0.21.7", sourceTitle: "v0.21.7", company: "Nous Research", source: tagUrl("v0.21.7"), categories: [] }],
      limit: 3,
      referenceDate: ref,
      onSkip: (i) => skipped.push(i),
    });
    expect(selected).toHaveLength(0);
    expect(skipped[0].reason).toBe("topik sama");
  });

  it("does not let an old release-candidate article block the stable release", () => {
    const selected = selectEditorialEdition({
      allFeedItems: [cand("v0.21.7")],
      existingEntries: [{ title: "Nous Research Tandai Kandidat Rilis 0.21.7", sourceTitle: "rc.9-v0.21.7", company: "Nous Research", source: tagUrl("rc.9-v0.21.7"), categories: [] }],
      limit: 3,
      referenceDate: ref,
    });
    expect(selected).toHaveLength(1);
  });
});

describe("jadwal dan jendela berita per edisi", () => {
  const hoursAgo = (ref, h) => new Date(ref.getTime() - h * 3600 * 1000);
  const cand = (company, title, score, publishedAt) => ({
    source: { company },
    item: { link: `https://${company.toLowerCase()}.com/${title.replace(/\W+/g, "-")}`, title, publishedAt },
    priority: { priorityScore: score, categories: ["Standar Umum"] },
  });

  it("memberi kedua edisi batas usia 2 hari", () => {
    expect(EDITIONS.pagi.maxAgeDays).toBe(2);
    expect(EDITIONS.malam.maxAgeDays).toBe(2);
  });

  it("menebak edisi dari jam WIB, longgar terhadap run yang molor", () => {
    const at = (iso) => resolveEditionByTime(new Date(iso));
    expect(at("2026-10-11T03:35:00Z")).toBe("pagi"); // 10.35 WIB tepat waktu
    expect(at("2026-10-11T10:50:00Z")).toBe("pagi"); // 17.50 WIB, molor 7 jam
    expect(at("2026-10-11T11:59:00Z")).toBe("pagi"); // 18.59 WIB
    expect(at("2026-10-11T12:00:00Z")).toBe("malam"); // 19.00 WIB
    expect(at("2026-10-11T15:05:00Z")).toBe("malam"); // 22.05 WIB tepat waktu
    expect(at("2026-10-11T20:40:00Z")).toBe("malam"); // 03.40 WIB, molor 5,5 jam
    expect(at("2026-10-11T21:00:00Z")).toBe("pagi"); // 04.00 WIB
  });

  it("pagi: rilis 1-2 hari lalu bersaing sejajar dengan rilis hari ini", () => {
    const ref = new Date("2026-10-11T03:35:00Z");
    const items = [
      cand("OpenAI", "Hari ini kecil", 10, hoursAgo(ref, 2)),
      cand("Anthropic", "Kemarin besar", 50, hoursAgo(ref, 20)),
      cand("Google", "Dua hari lalu", 45, hoursAgo(ref, 44)),
    ];
    const selected = selectEditorialEdition({ allFeedItems: items, limit: 2, referenceDate: ref, edition: EDITIONS.pagi });
    expect(selected.map((s) => s.item.title)).toEqual(["Kemarin besar", "Dua hari lalu"]);
  });

  it("malam: rilis hari ini didahulukan walau skornya lebih rendah", () => {
    const ref = new Date("2026-10-11T15:05:00Z");
    const items = [
      cand("OpenAI", "Hari ini kecil", 10, hoursAgo(ref, 2)),
      cand("Anthropic", "Kemarin besar", 50, hoursAgo(ref, 30)),
    ];
    const selected = selectEditorialEdition({ allFeedItems: items, limit: 1, referenceDate: ref, edition: EDITIONS.malam });
    expect(selected[0].item.title).toBe("Hari ini kecil");
  });

  it("kedua edisi menolak rilis lebih tua dari 2 hari", () => {
    const ref = new Date("2026-10-11T15:05:00Z");
    const items = [cand("OpenAI", "Tiga hari lalu", 50, hoursAgo(ref, 72))];
    for (const edition of [EDITIONS.pagi, EDITIONS.malam]) {
      expect(selectEditorialEdition({ allFeedItems: items, limit: 3, referenceDate: ref, edition })).toEqual([]);
    }
  });

  it("maxAgeDays eksplisit menimpa batas edisi", () => {
    const ref = new Date("2026-10-11T15:05:00Z");
    const items = [cand("OpenAI", "Tiga hari lalu", 50, hoursAgo(ref, 72))];
    const selected = selectEditorialEdition({ allFeedItems: items, limit: 3, referenceDate: ref, edition: EDITIONS.malam, maxAgeDays: 7 });
    expect(selected.length).toBe(1);
  });
});

describe("batas per perusahaan", () => {
  it("tidak mengambil lebih dari 2 berita dari satu perusahaan walau kandidat lain kurang", () => {
    const ref = new Date("2026-10-11T10:00:00Z");
    const mk = (n) => ({
      source: { company: "OpenClaw" },
      item: { link: `https://github.com/o/r/releases/tag/v${n}.0`, title: `Rilis fitur unik ${n}`, publishedAt: new Date(ref.getTime() - 3600 * 1000) },
      priority: { priorityScore: 40, categories: ["Fitur & Skills"] },
    });
    const selected = selectEditorialEdition({
      allFeedItems: [mk(1), mk(2), mk(3), mk(4)],
      limit: 6,
      referenceDate: ref,
    });
    expect(selected.length).toBe(2);
  });
});

describe("kurator AI (curateCandidatesWithAI & selectEditorialEditionWithAI)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const ref = new Date("2026-12-17T03:35:00Z");
  const mk = (company, title, score) => ({
    source: { company },
    item: {
      link: `https://${company.toLowerCase()}.com/${title.toLowerCase().replace(/\W+/g, "-")}`,
      title,
      summary: `Ringkasan resmi ${title}`,
      publishedAt: new Date(ref.getTime() - 3600 * 1000),
    },
    priority: { priorityScore: score, categories: ["Rilis Model"] },
    effectiveScore: score,
  });

  it("memilih kandidat sesuai urutan AI, menyimpan alasan, dan tetap membatasi maks 2 per perusahaan", async () => {
    const cands = [
      mk("OpenAI", "OpenAI Rilis Satu", 50),
      mk("OpenAI", "OpenAI Rilis Dua", 49),
      mk("OpenAI", "OpenAI Rilis Tiga", 48),
      mk("Anthropic", "Anthropic Rilis Penting", 45),
    ];

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                selected: [
                  { index: 3, reason: "Rilis berdampak dari Anthropic" },
                  { index: 0, reason: "Rilis model utama OpenAI" },
                  { index: 1, reason: "Pembaruan kedua OpenAI" },
                  { index: 2, reason: "OpenAI ketiga harus ditolak batas per perusahaan" },
                ],
              }),
            },
          },
        ],
      }),
    });

    const picked = await curateCandidatesWithAI({
      candidates: cands,
      limit: 3,
      apiKey: "sk-test",
    });

    expect(picked.map((p) => p.item.title)).toEqual([
      "Anthropic Rilis Penting",
      "OpenAI Rilis Satu",
      "OpenAI Rilis Dua",
    ]);
    expect(picked[0].aiReason).toBe("Rilis berdampak dari Anthropic");
  });

  it("fallback ke urutan skor deterministik bila panggilan API kurator gagal", async () => {
    const cands = [
      mk("Google", "Google Model", 50),
      mk("Anthropic", "Anthropic Model", 45),
    ];
    let fallbackErr = null;
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      text: async () => "server error",
    });

    const picked = await selectEditorialEditionWithAI({
      allFeedItems: cands,
      limit: 2,
      referenceDate: ref,
      apiKey: "sk-test",
      onCuratorFallback: (err) => {
        fallbackErr = err;
      },
    });

    expect(fallbackErr?.message).toMatch(/HTTP 500/);
    expect(picked.map((p) => p.source.company)).toEqual(["Google", "Anthropic"]);
  });

  it("pada edisi todayFirst (Malam), kandidat hari ini selalu didahulukan di atas backlog kemarin", async () => {
    const yesterday = new Date(ref.getTime() - 30 * 3600 * 1000);
    const items = [
      {
        source: { company: "Nous Research" },
        item: { link: "https://nous.example/v1-0-8", title: "Hermes Agent v1.0.8", summary: "Rilis hari ini", publishedAt: new Date(ref.getTime() - 3600 * 1000) },
        priority: { priorityScore: 10, categories: ["Standar Umum"] },
      },
      {
        source: { company: "AWS" },
        item: { link: "https://aws.example/bedrock", title: "AWS Bedrock Backlog", summary: "Backlog kemarin", publishedAt: yesterday },
        priority: { priorityScore: 50, categories: ["Rilis Model"] },
      },
      {
        source: { company: "Google" },
        item: { link: "https://google.example/gemini", title: "Google Gemini Backlog", summary: "Backlog kemarin", publishedAt: yesterday },
        priority: { priorityScore: 50, categories: ["Rilis Model"] },
      },
    ];

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: JSON.stringify({ selected: [{ index: 0, reason: "Pilih teratas di bucket" }] }) } }],
      }),
    });

    const picked = await selectEditorialEditionWithAI({
      allFeedItems: items,
      limit: 2,
      referenceDate: ref,
      edition: EDITIONS.malam,
      apiKey: "sk-test",
    });

    expect(picked.map((p) => p.item.title)).toEqual(["Hermes Agent v1.0.8", "AWS Bedrock Backlog"]);
  });

  it("pada edisi todayFirst, mengisi sisa slot dari kemarin tetap menghormati batas maks 2 per perusahaan", async () => {
    const yesterday = new Date(ref.getTime() - 30 * 3600 * 1000);
    const today = new Date(ref.getTime() - 2 * 3600 * 1000);
    const items = [
      {
        source: { company: "Google" },
        item: { link: "https://google.example/today-1", title: "Google Rilis Hari Ini Satu", summary: "Ringkasan", publishedAt: today },
        priority: { priorityScore: 45, categories: ["Fitur & Skills"] },
      },
      {
        source: { company: "Google" },
        item: { link: "https://google.example/today-2", title: "Google Rilis Hari Ini Dua", summary: "Ringkasan", publishedAt: today },
        priority: { priorityScore: 45, categories: ["Fitur & Skills"] },
      },
      {
        source: { company: "Google" },
        item: { link: "https://google.example/prev-google", title: "Google Kemarin Harus Dilewati", summary: "Ringkasan", publishedAt: yesterday },
        priority: { priorityScore: 50, categories: ["Rilis Model"] },
      },
      {
        source: { company: "Anthropic" },
        item: { link: "https://anthropic.example/prev-anth", title: "Anthropic Kemarin Masuk Sisa Slot", summary: "Ringkasan", publishedAt: yesterday },
        priority: { priorityScore: 40, categories: ["Produk Baru"] },
      },
    ];

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: JSON.stringify({ selected: [{ index: 0, reason: "Urutan pertama" }, { index: 1, reason: "Urutan kedua" }] }) } }],
      }),
    });

    const picked = await selectEditorialEditionWithAI({
      allFeedItems: items,
      limit: 3,
      referenceDate: ref,
      edition: EDITIONS.malam,
      apiKey: "sk-test",
    });

    expect(picked.map((p) => p.item.title)).toEqual([
      "Google Rilis Hari Ini Satu",
      "Google Rilis Hari Ini Dua",
      "Anthropic Kemarin Masuk Sisa Slot",
    ]);
  });
});
