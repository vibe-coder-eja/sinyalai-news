import { vi, describe, it, expect } from "vitest";

vi.mock("astro:content", () => ({
  getCollection: vi.fn(),
}));

import { formatDate, getLatestEdition, toIsoDate, type NewsEntry } from "../lib/news";

describe("formatDate", () => {
  it("formats Date objects into Indonesian locale date string", () => {
    const d = new Date("2026-07-15T12:00:00.000Z");
    expect(formatDate(d)).toBe("15 Juli 2026");
  });
});

describe("toIsoDate", () => {
  it("formats Date objects into standard ISO date string (YYYY-MM-DD)", () => {
    const d = new Date("2026-07-15T12:00:00.000Z");
    expect(toIsoDate(d)).toBe("2026-07-15");
  });
});

describe("getPublishedNews", () => {
  it("sorts articles primarily by release timestamp descending, then alphabetically by title", async () => {
    const { getCollection } = await import("astro:content");
    const mockEntries = [
      {
        id: "2",
        data: {
          title: "Zeta Model Release",
          publishedAt: new Date("2026-10-04T10:30:00Z"),
          draft: false,
        },
      },
      {
        id: "1",
        data: {
          title: "Alpha Model Release",
          publishedAt: new Date("2026-10-04T10:30:00Z"),
          draft: false,
        },
      },
      {
        id: "3",
        data: {
          title: "Beta Model Evening Release",
          publishedAt: new Date("2026-10-04T22:05:00Z"),
          draft: false,
        },
      },
      {
        id: "4",
        data: {
          title: "Alpha Model Evening Release",
          publishedAt: new Date("2026-10-04T22:05:00Z"),
          draft: false,
        },
      },
      {
        id: "7",
        data: {
          title: "Backdated Source Published This Edition",
          publishedAt: new Date("2026-09-29T12:00:00Z"),
          sitePublishedAt: new Date("2026-10-04T22:10:00Z"),
        },
      },
      {
        id: "5",
        data: {
          title: "Draft Story",
          publishedAt: new Date("2026-10-05T00:00:00Z"),
          draft: true,
        },
      },
      {
        id: "6",
        data: {
          title: "Archived Story",
          publishedAt: new Date("2026-10-06T00:00:00Z"),
          draft: false,
          archived: true,
        },
      },
    ];

    vi.mocked(getCollection).mockImplementation(async (_name: any, filter?: any) => {
      return mockEntries.filter(filter || (() => true)) as any;
    });

    const { getPublishedNews } = await import("../lib/news");
    const sorted = await getPublishedNews();

    expect(sorted.map((s) => s.data.title)).toEqual([
      "Backdated Source Published This Edition",
      "Alpha Model Evening Release",
      "Beta Model Evening Release",
      "Alpha Model Release",
      "Zeta Model Release",
    ]);
  });
});

describe("getLatestEdition", () => {
  function entry(id: string, edition?: NewsEntry["data"]["edition"]) {
    return { id, data: { edition } } as NewsEntry;
  }

  it("uses the WIB edition slot and includes all its articles, regardless of release date", () => {
    const latestEdition = { date: "2026-12-27", name: "malam" } as const;
    const first = entry("2026-12-27/first", latestEdition);
    const fromArchive = entry("2026-12-21/from-archive", latestEdition);
    const articles = [
      entry("manual"),
      entry("recovered-yesterday", { date: "2026-12-26", name: "malam" }),
      entry("same-day-morning", { date: "2026-12-27", name: "pagi" }),
      first,
      fromArchive,
    ];

    expect(getLatestEdition(articles)).toEqual({ ...latestEdition, articles: [first, fromArchive] });
  });

  it("leaves the edition undefined for older articles without edition metadata", () => {
    expect(getLatestEdition([entry("legacy")])).toBeUndefined();
  });
});
