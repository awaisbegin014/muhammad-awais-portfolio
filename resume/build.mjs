// Prints resume.html to public/resume.pdf with the Chrome installed on this computer.
// Set CHROME_PATH if Chrome is somewhere else. Needs internet access for the fonts.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("Chrome was not found. Set CHROME_PATH to its location.");

const profile = mkdtempSync(join(tmpdir(), "resume-"));
const output = fileURLToPath(new URL("../public/resume.pdf", import.meta.url));
try {
  execFileSync(
    chrome,
    [
      "--headless=new",
      `--user-data-dir=${profile}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=15000",
      `--print-to-pdf=${output}`,
      new URL("resume.html", import.meta.url).href,
    ],
    { stdio: "ignore" },
  );
  console.log(`Saved ${output}`);
} finally {
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
