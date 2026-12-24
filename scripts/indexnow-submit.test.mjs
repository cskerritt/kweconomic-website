import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { run } from "./indexnow-submit.mjs";

const base = "https://example.org";
const pages = [base + "/one", base + "/two", base + "/three"];
let cwd, options;
function write(file, text) {
  fs.writeFileSync(path.join(cwd, file), text);
}
function sitemap(urls) {
  write("public/pages.xml", "<urlset>" + urls.map((u) => `<url><loc>${u}</loc></url>`).join("") + "</urlset>");
}
beforeEach(() => {
  cwd = fs.mkdtempSync(path.join(os.tmpdir(), "indexnow-test-"));
  fs.mkdirSync(path.join(cwd, "public"));
  write("public/sitemap.xml", `<sitemapindex><sitemap><loc>${base}/pages.xml</loc></sitemap></sitemapindex>`);
  sitemap([...pages, "https://different.example/path"]);
  write("urls.txt", `# Test list\r\n\r\n  ${pages[1]} \r\n${pages[1]}\r\n`);
  write("empty.txt", "# No entries\n");
  options = { cwd, env: { INDEXNOW_KEY: "test-key" }, fetchImpl: vi.fn().mockResolvedValue({ status: 202 }), log: vi.fn() };
});
afterEach(() => fs.rmSync(cwd, { recursive: true, force: true }));

describe("IndexNow offline submission", () => {
  it("sends only URLs in the file", async () => {
    await run(["--urls", "urls.txt"], options);
    expect(options.fetchImpl).toHaveBeenCalledOnce();
    expect(JSON.parse(options.fetchImpl.mock.calls[0][1].body)).toEqual({
      host: "example.org", key: "test-key", keyLocation: base + "/test-key.txt", urlList: [pages[1]],
    });
  });
  it("deduplicates repeated sources in argument order", async () => {
    await run(["--url", pages[2], "--urls", "urls.txt", "--urls", "urls.txt", "--url", pages[1]], options);
    expect(JSON.parse(options.fetchImpl.mock.calls[0][1].body).urlList).toEqual([pages[2], pages[1]]);
  });
  it("dry-runs without a key or a request, and does not print a key when set", async () => {
    await run(["--dry-run", "--urls", "urls.txt"], options);
    await run(["--dry-run", "--url", pages[0]], { ...options, env: {} });
    expect(options.fetchImpl).not.toHaveBeenCalled();
    expect(JSON.stringify(options.log.mock.calls)).not.toContain("test-key");
    expect(JSON.parse(options.log.mock.calls[1][0]).urlList).toEqual([pages[1]]);
    expect(JSON.parse(options.log.mock.calls[3][0]).urlList).toEqual([pages[0]]);
  });
  for (const args of [
    ["--urls"], ["--urls", "--dry-run"], ["--urls", "missing.txt"], ["--urls", "empty.txt"],
    ["--url", ""], ["--url", "not-a-url"], ["--url", base + "/unlisted"], ["--url", "https://different.example/path"],
    ["--urls", "urls.txt", "--url", base + "/absent"], ["--urlls", "urls.txt"], ["urls.txt"], ["--"],
  ]) {
    it("rejects invalid selection before posting: " + args.join(" "), async () => {
      await expect(run(args, options)).rejects.toThrow();
      expect(options.fetchImpl).not.toHaveBeenCalled();
    });
  }
  it("requires a key to post", async () => {
    await expect(run(["--urls", "urls.txt"], { ...options, env: {} })).rejects.toThrow("INDEXNOW_KEY");
    expect(options.fetchImpl).not.toHaveBeenCalled();
  });
  it("keeps the no-argument sitemap behavior with a matching host", async () => {
    await run([], options);
    expect(JSON.parse(options.fetchImpl.mock.calls[0][1].body).urlList).toEqual(pages);
  });
  it("batches at 10,000 URLs and stops on the first error", async () => {
    sitemap(Array.from({ length: 10001 }, (_, i) => base + "/" + i));
    await run([], options);
    expect(options.fetchImpl.mock.calls.map(([, req]) => JSON.parse(req.body).urlList.length)).toEqual([10000, 1]);
    options.fetchImpl.mockClear().mockResolvedValueOnce({ status: 429 });
    await expect(run([], options)).rejects.toThrow("429");
    expect(options.fetchImpl).toHaveBeenCalledOnce();
  });
});
