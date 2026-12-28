import { getCollection, type CollectionEntry } from "astro:content";

export type NewsEntry = CollectionEntry<"news">;

export function getSitePublicationDate(article: NewsEntry): Date {
  return article.data.sitePublishedAt ?? article.data.publishedAt;
}

export async function getPublishedNews(): Promise<NewsEntry[]> {
  const entries = await getCollection("news", ({ data }) => data.draft !== true && data.archived !== true);
  return entries.sort((a, b) => {
    const siteTimeDiff = getSitePublicationDate(b).getTime() - getSitePublicationDate(a).getTime();
    const sourceTimeDiff = b.data.publishedAt.getTime() - a.data.publishedAt.getTime();
    return siteTimeDiff || sourceTimeDiff || a.data.title.localeCompare(b.data.title, "id-ID", { sensitivity: "base" });
  });
}

export function getLatestEdition(articles: NewsEntry[]) {
  const edition = articles.reduce<NewsEntry["data"]["edition"]>((latest, { data }) => {
    const current = data.edition;
    if (!current) return latest;
    if (!latest || current.date > latest.date ||
        (current.date === latest.date && current.name === "malam")) {
      return current;
    }
    return latest;
  }, undefined);
  if (!edition) return undefined;

  return {
    ...edition,
    articles: articles.filter(({ data }) => data.edition?.date === edition.date && data.edition.name === edition.name),
  };
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
