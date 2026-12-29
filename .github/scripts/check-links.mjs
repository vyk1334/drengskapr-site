import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const mode = process.argv.includes("--external")
  ? "external"
  : process.argv.includes("--internal")
    ? "internal"
    : null;

if (!mode) {
  console.error("Usage: node check-links.mjs --internal|--external");
  process.exit(1);
}

const root = process.cwd();
const htmlFiles = readdirSync(root).filter((name) => name.endsWith(".html"));
const cssFiles = ["assets/style.css"].filter((name) => existsSync(name));

const attrPattern = /\b(?:href|src)\s*=\s*["']([^"']+)["']/gi;
const cssUrlPattern = /url\(\s*["']?([^"')]+)["']?\s*\)/gi;
const cssImportPattern = /@import\s+url\(\s*["']?([^"')]+)["']?\s*\)/gi;

function collectFromHtml(file) {
  const text = readFileSync(file, "utf8");
  const found = [];
  for (const match of text.matchAll(attrPattern)) {
    found.push({ file, url: match[1].trim() });
  }
  return found;
}

function collectFromCss(file) {
  const text = readFileSync(file, "utf8").replace(/url\(\s*["']?data:[^)]+\)/gi, "url()");
  const found = [];
  for (const match of text.matchAll(cssUrlPattern)) {
    found.push({ file, url: match[1].trim() });
  }
  for (const match of text.matchAll(cssImportPattern)) {
    found.push({ file, url: match[1].trim() });
  }
  return found;
}

function isSkipped(url) {
  return (
    !url ||
    url.startsWith("#") ||
    url.startsWith("%") ||
    url.startsWith("data:") ||
    url.startsWith("mailto:") ||
    url.startsWith("tel:") ||
    url.startsWith("javascript:")
  );
}

function stripHashAndQuery(url) {
  return url.split("#")[0].split("?")[0];
}

function resolveInternal(fromFile, url) {
  const clean = stripHashAndQuery(url);
  if (!clean) return null;
  if (clean.startsWith("/")) {
    return path.join(root, clean);
  }
  return path.resolve(path.dirname(fromFile), clean);
}

function internalExists(target) {
  if (!target) return true;
  if (existsSync(target) && statSync(target).isFile()) return true;
  if (existsSync(target) && statSync(target).isDirectory()) {
    return existsSync(path.join(target, "index.html"));
  }
  if (existsSync(`${target}.html`)) return true;
  return false;
}

const refs = [
  ...htmlFiles.flatMap((file) => collectFromHtml(path.join(root, file))),
  ...cssFiles.flatMap((file) => collectFromCss(path.join(root, file))),
].filter((ref) => !isSkipped(ref.url));

if (mode === "internal") {
  const missing = [];
  for (const ref of refs) {
    if (/^https?:\/\//i.test(ref.url)) continue;
    const target = resolveInternal(ref.file, ref.url);
    if (!internalExists(target)) {
      missing.push(`${path.relative(root, ref.file)} -> ${ref.url}`);
    }
  }
  if (missing.length) {
    console.error("Broken internal links:");
    for (const item of missing) console.error(`  ${item}`);
    process.exit(1);
  }
  console.log(`Internal links OK (${refs.filter((ref) => !/^https?:\/\//i.test(ref.url)).length} references).`);
  process.exit(0);
}

const external = [...new Set(refs.map((ref) => ref.url).filter((url) => /^https?:\/\//i.test(url)))];

async function checkUrl(url) {
  const headers = {
    "user-agent": "DrengskaprSiteLinkCheck/1.0",
    accept: "*/*",
  };
  let lastError = "unknown error";
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      let response = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        headers,
        signal: controller.signal,
      });
      if (response.status === 405 || response.status === 403 || response.status === 400) {
        response = await fetch(url, {
          method: "GET",
          redirect: "follow",
          headers,
          signal: controller.signal,
        });
      }
      clearTimeout(timer);
      if (response.ok || (response.status >= 300 && response.status < 400)) {
        return { ok: true, status: response.status };
      }
      lastError = `HTTP ${response.status}`;
    } catch (error) {
      lastError = error.name === "AbortError" ? "timeout" : error.message;
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 500));
  }
  return { ok: false, error: lastError };
}

const warnings = [];
for (const url of external) {
  const result = await checkUrl(url);
  if (result.ok) {
    console.log(`OK  ${url}`);
  } else {
    warnings.push(`${url} (${result.error})`);
    console.warn(`WARN  ${url} (${result.error})`);
  }
}

if (warnings.length) {
  console.warn(`External link warnings: ${warnings.length}. These do not fail the build.`);
} else {
  console.log(`External links OK (${external.length} unique URLs).`);
}

process.exit(0);
