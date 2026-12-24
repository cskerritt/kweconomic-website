#!/usr/bin/env node
// npm run indexnow -- --dry-run [--urls <file>]... [--url <url>]...
// File format: one absolute URL per line. Empty lines and # comments are ignored.
// Only the no-source invocation selects the full sitemap. Explicit selections
// must match public sitemap URLs exactly. Validate all sources before any POST.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { collectSitemapPageUrls } from "./lib/sitemap-urls.mjs";

const ENDPOINT = "https://api.indexnow.org/IndexNow";
const BATCH_SIZE = 10000;

function selectUrls(tokens, cwd, allowed) {
  const selected = new Set();
  for (const { name, value } of tokens) {
    if (name === "dry-run") continue;
    if (!value?.trim()) throw new Error(`Missing --${name} value.`);
    const lines = name === "url"
      ? [value.trim()]
      : fs.readFileSync(path.resolve(cwd, value), "utf8").split(/\r?\n/)
          .map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
    if (!lines.length) throw new Error("No URLs in --urls file.");
    for (const url of lines) {
      if (!allowed.has(url)) throw new Error("Requested URL is not in the selected host's sitemap.");
      selected.add(url);
    }
  }
  return [...selected];
}

export async function run(argv, {
  cwd = process.cwd(), env = process.env, fetchImpl = globalThis.fetch, log = console.log,
} = {}) {
  const { tokens, values } = parseArgs({
    args: argv,
    tokens: true,
    options: {
      url: { type: "string", multiple: true },
      urls: { type: "string", multiple: true },
      "dry-run": { type: "boolean" },
    },
  });
  if (tokens.some((t) => t.kind !== "option")) throw new Error("Unexpected argument separator.");
  const dryRun = values["dry-run"];
  const key = env.INDEXNOW_KEY;
  if (!dryRun && !key?.trim()) throw new Error("INDEXNOW_KEY env var not set. Aborting.");

  const source = fs.existsSync(path.resolve(cwd, "public/sitemap.xml")) ? "public" : "dist";
  const all = collectSitemapPageUrls(path.resolve(cwd, source, "sitemap.xml"));
  if (!all.length) throw new Error("No page URLs in sitemap.");
  const host = env.INDEXNOW_HOST || new URL(all[0]).host;
  const allowed = new Set(all.filter((url) => {
    const parsed = new URL(url);
    return parsed.host === host && parsed.protocol === "https:" && !parsed.username && !parsed.password;
  }));
  if (!allowed.size) throw new Error("No HTTPS sitemap URLs on selected host.");
  const urls = values.url || values.urls ? selectUrls(tokens, cwd, allowed) : [...allowed];
  if (!urls.length) throw new Error("No URLs selected.");
  const batches = Math.ceil(urls.length / BATCH_SIZE);
  log(`${dryRun ? "[dry-run]" : "Submitting"} ${urls.length} URLs for ${host} in ${batches} batch(es).`);
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const urlList = urls.slice(i, i + BATCH_SIZE);
    if (dryRun) {
      log(JSON.stringify({ host, urlList }));
      continue;
    }
    const res = await fetchImpl(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
      redirect: "error",
    });
    log(`IndexNow batch ${i / BATCH_SIZE + 1}/${batches} (${urlList.length} URLs): ${res.status}`);
    if (res.status < 200 || res.status >= 300) throw new Error(`IndexNow failed with HTTP ${res.status}.`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
