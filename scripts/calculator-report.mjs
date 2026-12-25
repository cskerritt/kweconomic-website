// Read-only reporting helper. Example from the repository root, using the
// already authenticated Railway CLI and a project ID supplied by the operator:
//   node scripts/calculator-report.mjs PROJECT_ID YYYY-MM-DD [number-of-days]
// Dates start on the given Eastern day. No raw messages are written or printed.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { rollup } from "./calculator-rollup.mjs";

const dayMs = 86_400_000;
const uuid = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const invoke = (args) => execFileSync("railway", args, {
  encoding: "utf8", timeout: 120000, stdio: ["ignore", "pipe", "pipe"],
});

export function report(project, firstDay, days = 1, cli = invoke) {
  if (!uuid.test(project) || !Number.isInteger(days) || days < 1 || days > 7)
    throw new Error("Invalid scope");
  const start = rollup(firstDay, []).gaps[0].from;
  const dates = Array.from({ length: days }, (_, i) =>
    new Date(Date.parse(firstDay) + i * dayMs).toISOString().slice(0, 10));
  const end = rollup(dates.at(-1), []).gaps[0].to;
  const scope = ["--project", project, "--environment", "production",
    "--service", "kweconomic-website", "--json"];
  const list = JSON.parse(cli(["deployment", "list", ...scope, "--limit", "100"]));
  // Include the predecessor running at midnight, not just today's deploys.
  const candidates = list.filter((d) => ["SUCCESS", "REMOVED", "CRASHED", "REMOVING"].includes(d.status))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  const lines = [];
  let failures = 0, deployments = 0;
  for (const { id, createdAt, status } of candidates) {
    const created = Date.parse(createdAt);
    if (!uuid.test(id) || !Number.isFinite(created)) throw new Error("Invalid deployment");
    if (created >= end) continue;
    deployments++;
    try {
      // Server-side filter is mandatory. Never request HTTP, build or unfiltered logs.
      const output = cli(["logs", id, ...scope, "--filter", '"KW_CALC_V1"', "--lines", "500",
        "--since", new Date(start).toISOString(), "--until", new Date(end + 300000).toISOString()]);
      const batch = output.split(/\r?\n/).filter(Boolean);
      if (batch.length >= 500) failures++;
      lines.push(...batch);
    } catch {
      failures++;
    }
    if (created < start && status !== "CRASHED") break;
  }
  const data = dates.map((date) => rollup(date, lines));
  for (const day of data) {
    if (failures && day.records) {
      day.coverage = "partial";
      for (const item of Object.values(day.totals)) {
        item.contactRate = item.consultationRate = null;
      }
    }
  }
  return { deployments, failures, data };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const [, , project, date, days = "1"] = process.argv;
    console.log(JSON.stringify(report(project, date, Number(days))));
  } catch {
    console.error("Report unavailable. Check the Railway session, project ID, start date and 1 to 7 day range.");
    process.exitCode = 1;
  }
}
