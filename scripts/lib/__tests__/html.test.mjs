import { describe, expect, it } from "vitest";
import { parseListing, parseListingDate } from "../html.mjs";

const BASE = "https://www.anthropic.com/news";

const featured = `<a href="/news/a" class="x"><div><span>Announcements</span><time>Oct 6, 2026</time></div><h4>Judul &amp; A</h4><p class="b">Ringkasan A.</p></a>`;
const listItem = (href, date, title) =>
  `<a href="${href}" class="l"><div><time>${date}</time><span class="subject">Announcements</span></div><span class="PublicationList__title body-3"> ${title}</span></a>`;

describe("parseListingDate", () => {
  it("membaca format 'Oct 7, 2026' sebagai UTC", () => {
    expect(parseListingDate("Oct 7, 2026")?.toISOString()).toBe("2026-10-07T00:00:00.000Z");
  });
  it("membaca '7 October 2026' dan ISO", () => {
    expect(parseListingDate("7 October 2026")?.toISOString()).toBe("2026-10-07T00:00:00.000Z");
    expect(parseListingDate("2026-10-07")?.toISOString()).toBe("2026-10-07T00:00:00.000Z");
  });
  it("mengembalikan null untuk teks tak dikenal", () => {
    expect(parseListingDate("kemarin")).toBeNull();
    expect(parseListingDate("")).toBeNull();
  });
  it("membaca waktu ISO tanpa zona sebagai UTC, dan menghormati zona bila ada", () => {
    expect(parseListingDate("2026-10-12T09:00:00")?.toISOString()).toBe("2026-10-12T09:00:00.000Z");
    expect(parseListingDate("2026-10-12T09:00:00+07:00")?.toISOString()).toBe("2026-10-12T02:00:00.000Z");
  });
});

describe("parseListing: blok <article> (tautan judul dan <time> bersaudara)", () => {
  const amd = (href, iso, label, title) => `<article class="media"><div class="row"><div class="media-body">
    <div class="media-heading"><a href="${href}">
      ${title}   </a></div>
    <div class="date"><time datetime="${iso}">${label}</time></div></div></div></article>`;
  const base = "https://ir.amd.com/news-events/press-releases";

  it("membaca judul dari teks tautan, tanggal dari datetime, dan tautan absolut", () => {
    const html = amd("https://ir.amd.com/news-events/press-releases/detail/1301/helion", "2026-10-12T09:00:00", "Oct 12, 2026 9:00 am EDT", "Introducing AMD Helion &amp; Co");
    const [item] = parseListing(html, base);
    expect(item).toMatchObject({
      title: "Introducing AMD Helion & Co",
      link: "https://ir.amd.com/news-events/press-releases/detail/1301/helion",
      summary: "",
    });
    expect(item.publishedAt?.toISOString()).toBe("2026-10-12T09:00:00.000Z");
  });

  it("memakai teks tanggal bila datetime tidak ada, dan melewati blok tanpa tautan atau tanggal", () => {
    const html = [
      amd("/detail/2/b", "", "Oct 6, 2026 4:15 pm EDT", "Judul B"),
      `<article><time datetime="2026-10-01">Oct 1, 2026</time></article>`,
      `<article><a href="/detail/3/c">Judul C</a></article>`,
    ].join("\n");
    const items = parseListing(html, base);
    expect(items.map((i) => i.title)).toEqual(["Judul B"]);
    expect(items[0].link).toBe("https://ir.amd.com/detail/2/b");
    expect(items[0].publishedAt?.toISOString()).toBe("2026-10-06T00:00:00.000Z");
  });

  it("tidak dipakai bila pola <a><time> sudah menemukan artikel", () => {
    const items = parseListing(`<article>${featured}</article>`, BASE);
    expect(items.map((i) => i.link)).toEqual(["https://www.anthropic.com/news/a"]);
  });
});

describe("parseListing", () => {
  it("mengekstrak judul heading, ringkasan, tanggal, dan link absolut", () => {
    const [item] = parseListing(featured, BASE);
    expect(item).toMatchObject({
      title: "Judul & A",
      link: "https://www.anthropic.com/news/a",
      summary: "Ringkasan A.",
    });
    expect(item.publishedAt?.toISOString()).toBe("2026-10-06T00:00:00.000Z");
  });

  it("mengekstrak judul dari elemen ber-class title", () => {
    const [item] = parseListing(listItem("/news/b", "Oct 8, 2026", "Judul B"), BASE);
    expect(item.title).toBe("Judul B");
    expect(item.summary).toBe("");
  });

  it("mengabaikan anchor tanpa <time> atau tanpa judul", () => {
    const html = `<a href="/about">Tentang</a><a href="/news/c"><time>Oct 1, 2026</time></a>`;
    expect(parseListing(html, BASE)).toEqual([]);
  });

  it("menggabungkan duplikat dan mempertahankan yang berringkasan", () => {
    const html = listItem("/news/a", "Oct 6, 2026", "Judul A") + featured;
    const items = parseListing(html, BASE);
    expect(items).toHaveLength(1);
    expect(items[0].summary).toBe("Ringkasan A.");
  });

  it("menolak link non-HTTPS", () => {
    const html = listItem("http://example.com/x", "Oct 6, 2026", "X");
    expect(parseListing(html, BASE)).toEqual([]);
  });
});

describe("parseListing (kartu overlay)", () => {
  it("membaca kartu dengan anchor overlay aria-label dan card-date", () => {
    const html = `
      <div class="menu-card"><a href="/blog/kimi-k3" aria-label="Kimi K3" class="absolute inset-0"></a>
        <h4 class="card-title">Kimi K3</h4><p class="card-date">2026-07-16</p></div>
      <div class="menu-card"><a href="/blog/agent-swarm" aria-label="Agent Swarm" class="absolute"></a>
        <h4 class="card-title">Agent Swarm</h4><p class="card-date">2026-02-09</p></div>`;
    const items = parseListing(html, "https://www.kimi.ai/blog/");
    expect(items).toHaveLength(2);
    expect(items[0].title).toBe("Kimi K3");
    expect(items[0].link).toBe("https://www.kimi.ai/blog/kimi-k3");
    expect(items[1].publishedAt?.toISOString()).toBe("2026-02-09T00:00:00.000Z");
  });
});

describe("parseListing (tanggal tanpa <time>)", () => {
  it("membaca tanggal dari span teks dan ringkasan dari <p> terpanjang", () => {
    const html = `
      <a class="item" href="/en/news/v4-preview/"><p><span>News</span><span>April 24, 2026</span></p>
        <h3>DeepSeek-V4 Preview</h3><p>Model baru dengan konteks 1 juta token resmi dirilis.</p></a>
      <a href="/en/news/"><span>News</span></a>`;
    const items = parseListing(html, "https://www.deepseek.com/en/news/");
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe("DeepSeek-V4 Preview");
    expect(items[0].publishedAt?.toISOString()).toBe("2026-04-24T00:00:00.000Z");
    expect(items[0].summary).toContain("konteks 1 juta token");
  });
});

describe("parseListing: tautan berdiri sendiri (ai.meta.com/blog)", () => {
  const META = "https://ai.meta.com/blog/";
  const card = (date, title, href) =>
    `<div><div class="c"><p>Blog</p><div><p>${date}</p></div><h4>${title}</h4><div><p>${date}</p><a href="${href}"><span>Learn More</span></a></div></div></div>`;
  const page =
    `<nav><a href="/blog/">Blog</a><a href="https://ai.meta.com/blog/?page=2">2</a></nav>` +
    card("April 08, 2026", "Introducing Muse Spark: Scaling Towards Personal Superintelligence ", "https://ai.meta.com/blog/introducing-muse-spark-msl/") +
    card("July 27, 2026", "Reimagining Independence", "/blog/pittsburgh-sam-dino/");

  it("mengambil judul dan tanggal dari kartu sebelum tautan", () => {
    const items = parseListing(page, META);
    expect(items).toHaveLength(2);
    expect(items[0].title).toBe("Introducing Muse Spark: Scaling Towards Personal Superintelligence");
    expect(items[0].link).toBe("https://ai.meta.com/blog/introducing-muse-spark-msl/");
    expect(items[0].publishedAt?.toISOString()).toBe("2026-04-08T00:00:00.000Z");
    expect(items[1].link).toBe("https://ai.meta.com/blog/pittsburgh-sam-dino/");
    expect(items[1].publishedAt?.toISOString()).toBe("2026-07-27T00:00:00.000Z");
  });

  it("mengabaikan navigasi, paginasi, dan tautan luar", () => {
    const items = parseListing(page + `<a href="https://example.com/blog/x/">x</a>`, META);
    expect(items.map((i) => i.link)).not.toContain("https://example.com/blog/x/");
    expect(items.every((i) => !i.link.includes("page="))).toBe(true);
  });

  it("tidak mengganggu pola <a><time> yang sudah ada", () => {
    expect(parseListing(featured, BASE)).toHaveLength(1);
  });
});

describe("parseListing: struktur kartu modern Anthropic (/news, /engineering, /research)", () => {
  it("mengabaikan wrapper <article> bersarang serta link kategori, dan membaca baris daftar serta kartu carousel", () => {
    const html = `
      <article class="hero">
        <h1>News</h1><span>December 17, 2026</span>
        <article class="featured">
          <header><p><a href="/news/announcements">Announcements</a></p><time>Dec 5, 2026</time></header>
          <a href="/news/joint-statement-cryptography">
            <h3>Joint statement from Anthropic and OpenAI</h3>
            <p>Ringkasan pernyataan bersama.</p>
          </a>
        </article>
      </article>
      <div class="carousel">
        <header><a href="/news/features">Features</a><time>Sep 21, 2026</time></header>
        <a href="/features/ebola-response"><h2>The Situation Report</h2></a>
        <p>Ringkasan fitur.</p>
      </div>
      <div class="row">
        <div><a href="/news/model-hardware-standard-arm"><span><h3>Advancing the Model Hardware Standard with Arm</h3></span></a></div>
        <div><a href="/news/model-hardware-standard-arm"><p>Kerja sama dengan Arm untuk standar perangkat keras agen.</p></a></div>
        <div><a href="/news/announcements">Announcements</a></div>
        <div><time>Dec 16, 2026</time></div>
      </div>`;

    const items = parseListing(html, BASE);
    expect(items).toHaveLength(3);
    expect(items.map((i) => i.link)).toEqual([
      "https://www.anthropic.com/news/joint-statement-cryptography",
      "https://www.anthropic.com/features/ebola-response",
      "https://www.anthropic.com/news/model-hardware-standard-arm",
    ]);
    expect(items[0].title).toBe("Joint statement from Anthropic and OpenAI");
    expect(items[0].summary).toBe("Ringkasan pernyataan bersama.");
    expect(items[0].publishedAt?.toISOString()).toBe("2026-12-05T00:00:00.000Z");
    expect(items[2].title).toBe("Advancing the Model Hardware Standard with Arm");
    expect(items[2].publishedAt?.toISOString()).toBe("2026-12-16T00:00:00.000Z");
    expect(items[2].summary).toContain("Kerja sama dengan Arm");
  });

  it("membaca pola <h3><a href>Judul</a></h3> pada halaman engineering/research", () => {
    const html = `
      <article>
        <header><a href="/research/team/economics">Economics</a><time>Dec 15, 2026</time></header>
        <div><h3><a href="/institute/scaling-agents">Evidence from scaling agents at Anthropic</a></h3>
        <p>Agents now outnumber employees at Anthropic.</p></div>
      </article>`;
    const items = parseListing(html, "https://www.anthropic.com/research");
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe("Evidence from scaling agents at Anthropic");
    expect(items[0].link).toBe("https://www.anthropic.com/institute/scaling-agents");
    expect(items[0].publishedAt?.toISOString()).toBe("2026-12-15T00:00:00.000Z");
    expect(items[0].summary).toBe("Agents now outnumber employees at Anthropic.");
  });
});

describe("parseListing: payload RSC Next.js (dev.meta.ai/resources/blog)", () => {
  const DEV_META = "https://dev.meta.ai/resources/blog";

  it("mengekstrak artikel dari chunk self.__next_f.push dengan tanggal unix", () => {
    const flight = JSON.stringify([
      "postHub",
      {
        posts: [
          "$26:0:props:posts:0",
          {
            cms_id: "payload-route:177",
            collection: "blog",
            slug: "introducing-muse-realtime-voice",
            title: "Muse Realtime Voice: Give a voice to your agent",
            description: "A frontier voice for the agents you already run.",
            creation_time: 1797465600,
            portal_href: "/resources/blog/introducing-muse-realtime-voice",
          },
          {
            cms_id: "payload-route:18",
            collection: "blog",
            slug: "build-with-muse-image-2-and-muse-video-2",
            title: "Start creating with Muse Image 2 and Muse Video 2",
            description: "",
            creation_time: 1797292800,
            portal_href: "/resources/blog/build-with-muse-image-2-and-muse-video-2",
          },
        ],
      },
    ]);
    const html = `
      <html><body>
        <a href="/resources/blog/introducing-muse-realtime-voice"><span>Read more</span></a>
        <script>self.__next_f.push([1,${JSON.stringify(flight)}])</script>
      </body></html>`;

    const items = parseListing(html, DEV_META);
    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({
      title: "Muse Realtime Voice: Give a voice to your agent",
      link: "https://dev.meta.ai/resources/blog/introducing-muse-realtime-voice",
      summary: "A frontier voice for the agents you already run.",
    });
    expect(items[0].publishedAt?.toISOString()).toBe("2026-12-17T00:00:00.000Z");
    expect(items[1].link).toBe("https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2");
    expect(items[1].publishedAt?.toISOString()).toBe("2026-12-15T00:00:00.000Z");
  });

  it("menggabungkan duplikat dengan mempertahankan ringkasan dan menolak URL non-HTTPS", () => {
    const flight = JSON.stringify([
      {
        collection: "blog",
        title: "Post A",
        description: "",
        creation_time: 1797465600,
        portal_href: "/resources/blog/post-a",
      },
      {
        collection: "blog",
        title: "Post A",
        description: "Ringkasan lengkap Post A.",
        creation_time: 1797465600,
        portal_href: "/resources/blog/post-a",
      },
      {
        collection: "blog",
        title: "Post Insecure",
        description: "Harus ditolak.",
        creation_time: 1797465600,
        portal_href: "http://example.com/post-insecure",
      },
    ]);
    const html = `<script>self.__next_f.push([1,${JSON.stringify(flight)}])</script>`;
    const items = parseListing(html, DEV_META);
    expect(items).toHaveLength(1);
    expect(items[0].summary).toBe("Ringkasan lengkap Post A.");
  });
});
