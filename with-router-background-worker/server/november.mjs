// Only the API route and the terminal import this module.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { promisify } from "node:util";

const execute = promisify(execFile);
export const directory = resolve("first-export");
const id = "november";
const month = "2026-11";
const bytes = 2_377_880;
const digest = "0521686ea4ff8ff6890666933705c377ba11b5cbc4a9bc39f91a015d6b43b10e";

async function run(script, ...args) {
  const { stdout } = await execute(process.execPath, [script, ...args], {
    cwd: directory, env: {}, encoding: "buffer", maxBuffer: bytes, timeout: 10_000,
  });
  return stdout;
}

export async function report(action) {
  const args = action === "status" ? [id] : [id, month];
  const row = JSON.parse(await run("worker.mjs", action, ...args));
  if (row.id !== id || row.month !== month) throw Error("Unexpected request");
  if (row.status === "pending") return { status: "pending" };
  if (row.status !== "succeeded" || row.rows !== 100_000 ||
      row.bytes !== bytes || row.sha256 !== digest) throw Error("Unexpected report");
  return { status: "succeeded", rows: row.rows };
}

export async function finish() {
  // Only finish this request if the original month matches. Reopening is safe.
  if ((await report("work-checked")).status !== "succeeded") throw Error("Still pending");
}

export async function download() {
  const csv = await run("save-csv.mjs", "--stdout", id, month);
  if (csv.length !== bytes || createHash("sha256").update(csv).digest("hex") !== digest) {
    throw Error("Unexpected CSV");
  }
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="november.csv"',
      "Cache-Control": "no-store",
    },
  });
}
