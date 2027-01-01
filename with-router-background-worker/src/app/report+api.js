import { existsSync } from "node:fs";
import { join } from "node:path";
import { directory, download, report } from "../../server/november.mjs";

let pendingSave;

function json(body, status) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function handle(request, save) {
  const url = new URL(request.url);
  if (process.env.NODE_ENV !== "development" || process.env.LOCAL_EXPORT !== "1" ||
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    return json({ status: "disabled" }, 404);
  }
  if (save && request.headers.get("x-save-export") !== "november") {
    return json({ status: "invalid" }, 400);
  }
  if (!existsSync(join(directory, "worker.mjs"))) return json({ status: "setup" }, 503);

  try {
    let receipt;
    if (save) {
      if (pendingSave) return json({ status: "unknown" }, 409);
      pendingSave = report("request").finally(() => { pendingSave = undefined; });
      receipt = await pendingSave;
    } else {
      // A failed reply can still mean the request committed. Read after the writer exits.
      if (pendingSave) await pendingSave.catch(() => {});
      else if (!existsSync(join(directory, "first-export.sqlite"))) {
        // A leftover journal can mean the original database is missing.
        for (const suffix of ["-journal", "-shm", "-wal"]) {
          if (existsSync(join(directory, "first-export.sqlite" + suffix))) {
            return json({ status: "unknown" }, 503);
          }
        }
        return json({ status: "empty" }, 200);
      }
      receipt = await report("status");
      if (receipt.status === "succeeded" && url.searchParams.get("download") === "csv") {
        return await download();
      }
    }
    return json(receipt, receipt.status === "pending" ? 202 : 200);
  } catch {
    return json({ status: "unknown" }, 503);
  }
}

export function GET(request) {
  return handle(request, false);
}

export function POST(request) {
  return handle(request, true);
}
