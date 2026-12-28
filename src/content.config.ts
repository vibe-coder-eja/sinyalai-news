import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const secureUrl = z.string().url().refine((value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}, {
  message: "Source URL must use HTTPS and must not contain credentials",
});

const news = defineCollection({
  loader: glob({
    base: "./src/content/news",
    pattern: "**/[^_]*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    company: z.string(),
    source: secureUrl,
    author: z.string().default("Redaktur Sinyal AI News (RSAIN)"),
    publishedAt: z.coerce.date(),
    sitePublishedAt: z.coerce.date().optional(),
    edition: z.object({
      date: z.iso.date(),
      name: z.enum(["pagi", "malam"]),
    }).optional(),
    fromReleaseArchive: z.boolean().default(false),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    archived: z.boolean().default(false),
    // Metadata pipeline (tidak ditampilkan): judul asli sumber dan kategori editorial.
    sourceTitle: z.string().optional(),
    categories: z.array(z.string()).optional(),
  }),
});

export const collections = { news };
