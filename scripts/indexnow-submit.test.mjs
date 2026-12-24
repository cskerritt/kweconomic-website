import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { run } from "./indexnow-submit.mjs";

vi.mock("node:child_process", () => ({ execFileSync: vi.fn() }));
const revision = "a".repeat(40);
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
  // Simulate Git object reads without creating a repository or contacting IndexNow.
  const index = fs.readFileSync(path.join(cwd, "public/sitemap.xml"), "utf8");
  execFileSync.mockReset().mockImplementation((_git, [, cmd, spec]) => {
    if (cmd === "rev-parse") return revision;
    if (spec === revision + ":public/sitemap.xml") return index;
    if (spec === revision + ":public/pages.xml") return fs.readFileSync(path.join(cwd, "public/pages.xml"), "utf8");
    throw new Error("Unexpected snapshot read");
  });
  write("urls.txt", `# Test list\r\n\r\n  ${pages[1]} \r\n${pages[1]}\r\n`);
  write("empty.txt", "# No entries\n");
  options = { cwd, env: { INDEXNOW_KEY: "test-key" }, fetchImpl: vi.fn().mockResolvedValue({ status: 202 }), log: vi.fn() };
});
afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(cwd, { recursive: true, force: true });
});

describe("IndexNow offline submission", () => {
  it("uses a single pinned commit despite uncommitted changes to both files", async () => {
    const committedChild = fs.readFileSync(path.join(cwd, "public/pages.xml"), "utf8");
    const readGit = execFileSync.getMockImplementation();
    execFileSync.mockImplementation((cmd, args) =>
      args[2] === revision + ":public/pages.xml" ? committedChild : readGit(cmd, args));
    write("public/sitemap.xml", "<urlset><loc>https://example.org/draft</loc></urlset>");
    sitemap([base + "/draft"]);
    await run([], options);
    expect(execFileSync.mock.calls.map(([, args]) => args.slice(1))).toEqual([
      ["rev-parse", "--verify", "HEAD^{commit}"],
      ["show", revision + ":public/sitemap.xml"],
      ["show", revision + ":public/pages.xml"],
    ]);
    expect(JSON.parse(options.fetchImpl.mock.calls[0][1].body).urlList).toEqual(pages);
  });
  it("fails closed outside Git or with a missing committed child, while preview is offline", async () => {
    execFileSync.mockImplementation(() => { throw new Error("missing"); });
    await run(["--dry-run"], options);
    expect(execFileSync).not.toHaveBeenCalled();
    await expect(run([], options)).rejects.toThrow("Git checkout");
    execFileSync.mockReturnValueOnce(revision).mockReturnValueOnce("<sitemapindex><loc>https://example.org/missing.xml</loc></sitemapindex>");
    await expect(run([], options)).rejects.toThrow("committed sitemaps");
    expect(options.fetchImpl).not.toHaveBeenCalled();
  });
  it("supplies a 25-second deadline and reports timeout without retry", async () => {
    const signal = AbortSignal.abort(new DOMException("timeout", "TimeoutError"));
    const timeout = vi.spyOn(AbortSignal, "timeout").mockReturnValue(signal);
    options.fetchImpl.mockImplementationOnce((_endpoint, request) => request.signal.throwIfAborted());
    await expect(run([], options)).rejects.toThrow("timed out after 25 seconds");
    expect(timeout).toHaveBeenCalledWith(25000);
    expect(options.fetchImpl).toHaveBeenCalledOnce();
  });
  it("reports bounded single-line errors without leaking the key or terminal controls", async () => {
    const body = "Bad host\n\u001b[31m key=test-key\r\n" + "X".repeat(5000);
    options.fetchImpl.mockResolvedValueOnce(new Response(body, { status: 422 }));
    const error = await run([], options).catch((err) => err);
    expect(error.message).toContain("HTTP 422. Bad host");
    expect(error.message).not.toContain("test-key");
    expect(error.message).not.toMatch(/[^ -~]/);
    expect(error.message.length).toBeLessThan(350);
  });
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
