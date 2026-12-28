import assert from "node:assert/strict";
import { test } from "vitest";
import { verifyEdition } from "../edition-deployment.mjs";

const site = "https://sinyalai.example";
const paths = ["/berita/2026-12-21/artikel-lama/", "/berita/2026-12-27/artikel-baru/"];

function publicPages({ missingArticle, missingRssItem, wrongCanonical } = {}) {
  return async (url, options) => {
    assert.ok(url.searchParams.has("edition-check"));
    assert.equal(options.redirect, "error");
    if (url.pathname === "/rss.xml") {
      const items = paths
        .filter((path) => path !== missingRssItem)
        .map((path) => `<item><link>${site}${path}</link></item>`);
      return new Response(`<rss version="2.0"><channel>${items.join("")}</channel></rss>`);
    }
    if (url.pathname === missingArticle) return new Response("Not found", { status: 404 });
    const canonicalPath = url.pathname === wrongCanonical ? "/" : url.pathname;
    return new Response(`<link rel="canonical" href="${site}${canonicalPath}">`);
  };
}

test("verifies all article URLs and their RSS entries, including backdated articles", async () => {
  await verifyEdition(site, paths, publicPages());
});

test("rejects an edition when an article still returns 404", async () => {
  await assert.rejects(verifyEdition(site, paths, publicPages({ missingArticle: paths[0] })), /HTTP 404/);
});

test("rejects a successful HTTP response with the wrong canonical URL", async () => {
  await assert.rejects(verifyEdition(site, paths, publicPages({ wrongCanonical: paths[0] })), /canonical tidak cocok/);
});

test("rejects stale RSS even when all article pages are live", async () => {
  await assert.rejects(verifyEdition(site, paths, publicPages({ missingRssItem: paths[1] })), /belum memuat/);
});
