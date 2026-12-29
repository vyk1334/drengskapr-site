import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";

const outDir = process.argv[2];
const includeCname = process.argv.includes("--cname");

if (!outDir) {
  console.error("Usage: node scripts/assemble-site.mjs <output-dir> [--cname]");
  process.exit(1);
}

const root = process.cwd();
const dest = path.resolve(root, outDir);

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });

const htmlFiles = readdirSync(root).filter((name) => name.endsWith(".html"));
if (htmlFiles.length === 0) {
  console.error("No HTML files found in the repository root.");
  process.exit(1);
}

for (const name of htmlFiles) {
  cpSync(path.join(root, name), path.join(dest, name));
}

cpSync(path.join(root, "assets"), path.join(dest, "assets"), { recursive: true });

const calendarAppSrc = path.join(root, "calendar-app");
const calendarAppIndex = path.join(calendarAppSrc, "index.html");
if (!existsSync(calendarAppIndex)) {
  console.error("calendar-app/index.html is missing.");
  process.exit(1);
}
cpSync(calendarAppSrc, path.join(dest, "calendar-app"), { recursive: true });

if (includeCname) {
  cpSync(path.join(root, "CNAME"), path.join(dest, "CNAME"));
}

if (!existsSync(path.join(dest, "index.html"))) {
  console.error("Assembled site is missing index.html.");
  process.exit(1);
}

if (!existsSync(path.join(dest, "calendar-app", "index.html"))) {
  console.error("Assembled site is missing calendar-app/index.html.");
  process.exit(1);
}

if (includeCname && !existsSync(path.join(dest, "CNAME"))) {
  console.error("Assembled site is missing CNAME.");
  process.exit(1);
}

console.log(`Assembled public site files in ${path.relative(root, dest) || "."}:`);
for (const name of readdirSync(dest).sort()) {
  console.log(`  ${name}`);
}
