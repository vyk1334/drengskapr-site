import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { readdirSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const vnu = require("vnu-jar");
const jar = String(vnu);

const htmlFiles = readdirSync(".")
  .filter((name) => name.endsWith(".html"))
  .map((name) => path.resolve(name));

if (htmlFiles.length === 0) {
  console.error("No HTML files found in the repository root.");
  process.exit(1);
}

const result = spawnSync(
  "java",
  ["-jar", jar, "--errors-only", "--skip-non-html", ...htmlFiles],
  { stdio: "inherit" }
);

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
