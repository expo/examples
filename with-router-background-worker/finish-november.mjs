import { finish } from "./server/november.mjs";

try {
  await finish();
  console.log("Reopen the page to download the CSV.");
} catch {
  console.error("Check the saved request in the original project before continuing.");
  process.exitCode = 1;
}
