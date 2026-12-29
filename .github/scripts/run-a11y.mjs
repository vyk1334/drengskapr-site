import { spawnSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const config = require("../../.pa11yci.json");

const chromeCandidates = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chromePath = chromeCandidates.find((candidate) => existsSync(candidate));
if (chromePath) {
  config.defaults.chromeLaunchConfig = {
    ...(config.defaults.chromeLaunchConfig || {}),
    executablePath: chromePath,
  };
}

writeFileSync(".pa11yci.runtime.json", JSON.stringify(config, null, 2));

const result = spawnSync(
  "npx",
  ["pa11y-ci", "--config", ".pa11yci.runtime.json", "--json"],
  { encoding: "utf8" }
);

if (result.stdout) {
  writeFileSync("a11y-report.json", result.stdout);
  process.stdout.write(result.stdout);
}
if (result.stderr) {
  process.stderr.write(result.stderr);
}

process.exit(result.status ?? 1);
