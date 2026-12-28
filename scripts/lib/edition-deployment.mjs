import { execFile } from "node:child_process";
import { promisify } from "node:util";

const runGit = promisify(execFile);

export async function articlePaths(commit) {
  const { stdout } = await runGit(
    "git",
    ["diff-tree", "--no-commit-id", "--name-only", "--diff-filter=A", "-r", "-z", commit],
    { encoding: "utf8" },
  );

  return stdout.split("\0").flatMap((file) => {
    const match = /^src\/content\/news\/(\d{4}-\d{2}-\d{2})\/([a-z0-9-]+)\.md$/.exec(file);
    return match ? [`/berita/${match[1]}/${match[2]}/`] : [];
  });
}

async function getPublicPage(url, fetchPage) {
  const requestUrl = new URL(url);
  requestUrl.searchParams.set("edition-check", Date.now());
  const response = await fetchPage(requestUrl, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status !== 200) throw new Error(`${url.pathname}: HTTP ${response.status}`);
  return response.text();
}

export async function verifyEdition(site, paths, fetchPage = fetch) {
  if (!paths.length) throw new Error("Commit edisi tidak memuat artikel baru.");
  const urls = paths.map((path) => new URL(path, site));
  const rssUrl = new URL("/rss.xml", site);
  const checks = urls.map(async (url) => {
    const html = await getPublicPage(url, fetchPage);
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
    if (canonical?.replace(/\/$/, "") !== url.href.replace(/\/$/, "")) {
      throw new Error(`${url.pathname}: URL canonical tidak cocok`);
    }
  });

  checks.push((async () => {
    const rss = await getPublicPage(rssUrl, fetchPage);
    if (!/<rss[\s>]/.test(rss)) throw new Error("/rss.xml: respons bukan RSS");
    for (const url of urls) {
      if (!rss.includes(`<link>${url.href}</link>`)) {
        throw new Error(`/rss.xml: belum memuat ${url.pathname}`);
      }
    }
  })());

  const failures = (await Promise.allSettled(checks)).filter((result) => result.status === "rejected");
  if (failures.length) throw new Error(failures.map((result) => result.reason.message).join("\n"));
}
