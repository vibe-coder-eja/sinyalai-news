import { readFileSync } from "node:fs";
import { setTimeout } from "node:timers/promises";
import { articlePaths, verifyEdition } from "./lib/edition-deployment.mjs";

const [commit, attemptArg = "1"] = process.argv.slice(2);
const attempts = Number(attemptArg);
if (!/^[0-9a-f]{40}$/.test(commit ?? "") || !Number.isInteger(attempts) || attempts < 1) {
  console.error("Penggunaan: node scripts/verify-edition.mjs <SHA commit> [jumlah percobaan]");
  process.exit(1);
}

const host = readFileSync(new URL("../public/CNAME", import.meta.url), "utf8").trim();
const site = new URL(`https://${host}`);
const paths = await articlePaths(commit);
if (!paths.length) {
  console.error(`Commit ${commit} tidak memuat artikel baru.`);
  process.exit(1);
}

for (let attempt = 1; attempt <= attempts; attempt++) {
  try {
    await verifyEdition(site, paths);
    console.log(`${paths.length} artikel terverifikasi di situs publik dan RSS untuk ${commit}.`);
    break;
  } catch (error) {
    console.error(`Verifikasi ${attempt}/${attempts} gagal: ${error.message}`);
    if (attempt === attempts) process.exitCode = 1;
    else await setTimeout(10_000);
  }
}
