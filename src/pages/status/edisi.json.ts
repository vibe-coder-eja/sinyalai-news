import type { APIRoute } from "astro";
import { getPublishedNews, type NewsEntry } from "../../lib/news";
import { withBase } from "../../lib/url";

type EditionStatus = NonNullable<NewsEntry["data"]["edition"]> & { articles: string[] };

export const GET: APIRoute = async () => {
  const editions = new Map<string, EditionStatus>();
  for (const { id, data } of await getPublishedNews()) {
    if (!data.edition) continue;
    const { date, name } = data.edition;
    const key = `${date}/${name}`;
    const status = editions.get(key) ?? { date, name, articles: [] };
    status.articles.push(withBase(`/berita/${id}/`));
    editions.set(key, status);
  }

  const recent = [...editions.values()]
    .sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name))
    .slice(0, 14);

  return new Response(JSON.stringify({ editions: recent }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
