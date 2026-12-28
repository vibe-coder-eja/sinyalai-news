import { describe, expect, it, vi } from "vitest";
import { getCollection } from "astro:content";
import { GET } from "../pages/status/edisi.json.ts";

vi.mock("astro:content", () => ({ getCollection: vi.fn() }));

describe("public edition status", () => {
  it("groups public articles by WIB slot and excludes hidden or unassigned entries", async () => {
    const date = "2026-12-27";
    const morning = { date, name: "pagi" };
    const evening = { date, name: "malam" };
    const publishedAt = new Date(date);
    const entries = [
      { id: "2026-12-21/backlog", data: { title: "Backlog", publishedAt, edition: evening } },
      { id: "2026-12-27/evening", data: { title: "Evening", publishedAt, edition: evening } },
      { id: "2026-12-27/morning", data: { title: "Morning", publishedAt, edition: morning } },
      { id: "draft", data: { title: "Draft", publishedAt, edition: morning, draft: true } },
      { id: "archived", data: { title: "Archived", publishedAt, edition: morning, archived: true } },
      { id: "manual", data: { title: "Manual", publishedAt } },
    ];
    vi.mocked(getCollection).mockImplementation(async (_name, filter) => {
      const news = entries as unknown as Awaited<ReturnType<typeof getCollection>>;
      return news.filter(filter ?? (() => true));
    });

    const response = await GET({} as Parameters<typeof GET>[0]);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(await response.json()).toEqual({
      editions: [
        { ...evening, articles: ["/berita/2026-12-21/backlog/", "/berita/2026-12-27/evening/"] },
        { ...morning, articles: ["/berita/2026-12-27/morning/"] },
      ],
    });
  });
});
