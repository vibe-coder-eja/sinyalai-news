import { describe, it, expect } from "vitest";
import { extractPageMetadata, inferCompanyFromUrl, prepareUrlArticle, resolveRawReadmeUrl } from "../url-article.mjs";

describe("inferCompanyFromUrl", () => {
  const sources = [
    { company: "Google", home: "https://deepmind.google/discover/blog/", url: "https://deepmind.google/blog/rss.xml" },
    { company: "Anthropic", home: "https://www.anthropic.com/news", url: "https://www.anthropic.com/news" },
  ];

  it("matches known company domain from sources.json", () => {
    expect(inferCompanyFromUrl("https://deepmind.google/models/gemini/", sources)).toBe("Google");
    expect(inferCompanyFromUrl("https://www.anthropic.com/research/scaling", sources)).toBe("Anthropic");
  });

  it("falls back to siteName or cleaned hostname for unknown domains", () => {
    expect(inferCompanyFromUrl("https://www.perplexity.ai/hub/blog/sonar", sources, "Perplexity")).toBe("Perplexity");
    expect(inferCompanyFromUrl("https://blog.cursor.com/composer-2", sources, "")).toBe("Cursor");
    expect(inferCompanyFromUrl("https://github.com/vercel/ai/releases/tag/v5.0", sources, "GitHub")).toBe("GitHub");
  });
});

describe("extractPageMetadata", () => {
  it("extracts title without site suffix, description, published date, and article body", () => {
    const html = `
      <html><head>
        <meta property="og:site_name" content="Cursor" />
        <meta property="og:title" content="Introducing Composer 2 — Cursor" />
        <meta name="description" content="Cursor introduces faster agentic editing across repositories." />
        <meta property="article:published_time" content="2026-12-16T09:00:00Z" />
      </head><body>
        <article>
          <p>Cursor announced Composer 2 today with faster multi-file edits and built-in verification across large repositories.</p>
          <p>Developers can enable the new mode directly in settings without additional configuration or external keys.</p>
        </article>
      </body></html>`;

    const meta = extractPageMetadata(html, "https://cursor.com/blog/composer-2");
    expect(meta.title).toBe("Introducing Composer 2");
    expect(meta.summary).toBe("Cursor introduces faster agentic editing across repositories.");
    expect(meta.publishedAt?.toISOString()).toBe("2026-12-16T09:00:00.000Z");
    expect(meta.siteName).toBe("Cursor");
    expect(meta.sourceText).toContain("Composer 2");
  });

  it("reads JSON-LD datePublished when meta date tags are absent", () => {
    const html = `
      <html><head>
        <title>New Model Release</title>
        <script type="application/ld+json">{"@type":"BlogPosting","datePublished":"2026-12-14"}</script>
      </head><body><main><p>This release brings improved reasoning performance and lower latency for developer workflows.</p></main></body></html>`;
    const meta = extractPageMetadata(html, "https://example.ai/blog/model");
    expect(meta.publishedAt?.toISOString()).toBe("2026-12-14T00:00:00.000Z");
  });
});

describe("prepareUrlArticle", () => {
  it("rejects insecure or local URLs", async () => {
    await expect(prepareUrlArticle({ url: "http://example.com/news" })).rejects.toThrow(/HTTPS/);
    await expect(prepareUrlArticle({ url: "https://localhost/news" })).rejects.toThrow(/HTTPS/);
  });

  it("uses pastedText fallback when site blocks automated fetch", async () => {
    const longText =
      "Perplexity Unveils New Research Agent\n\n" +
      "Perplexity today launched a new automated research capability for enterprise teams. ".repeat(4);

    const prepared = await prepareUrlArticle({
      url: "https://www.perplexity.ai/hub/blog/research-agent",
      company: "Perplexity",
      date: "2026-12-16",
      pastedText: longText,
      fetcher: async () => ({ ok: false, status: 403, error: "HTTP 403 Forbidden" }),
    });

    expect(prepared.company).toBe("Perplexity");
    expect(prepared.title).toBe("Perplexity Unveils New Research Agent");
    expect(prepared.publishedAt.toISOString()).toBe("2026-12-16T00:00:00.000Z");
    expect(prepared.dateMissing).toBe(false);
    expect(prepared.sourceText).toContain("automated research capability");
  });

  it("throws descriptive error on blocked fetch without pastedText", async () => {
    await expect(
      prepareUrlArticle({
        url: "https://x.ai/news/grok-update",
        fetcher: async () => ({ ok: false, status: 403, error: "HTTP 403 Forbidden" }),
      }),
    ).rejects.toThrow(/HTTP 403 Forbidden/);
  });

  it("resolves raw README URL for Hugging Face and GitHub repos and prefers longer README content", async () => {
    expect(resolveRawReadmeUrl("https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214")).toBe(
      "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/raw/main/README.md",
    );
    expect(resolveRawReadmeUrl("https://github.com/vercel/ai")).toBe(
      "https://raw.githubusercontent.com/vercel/ai/HEAD/README.md",
    );

    const prepared = await prepareUrlArticle({
      url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
      company: "DeepSeek",
      date: "2026-12-17",
      fetcher: async (u) => {
        if (u.endsWith("/README.md")) {
          return {
            ok: true,
            finalUrl: u,
            html: "---\nlicense: mit\n---\n# DeepSeek-V4.1-Flash\n\n" + "Model ini mendukung konteks panjang dan inferensi cepat untuk pengembang. ".repeat(5),
          };
        }
        return {
          ok: true,
          finalUrl: u,
          html: "<html><head><title>deepseek-ai/DeepSeek-V4.1-Flash-1214 · Hugging Face</title></head><body><article>Card</article></body></html>",
        };
      },
    });

    expect(prepared.title).toBe("deepseek-ai/DeepSeek-V4.1-Flash-1214");
    expect(prepared.sourceText).toContain("DeepSeek-V4.1-Flash");
    expect(prepared.sourceText).not.toContain("license: mit");
  });
});
