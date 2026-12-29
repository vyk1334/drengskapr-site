import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const pages = [
  "index.html",
  "store.html",
  "calendar.html",
  "about.html",
  "contact.html",
  "heathen-calendar-v1.html",
  "heathen-calendar-about.html",
];

const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

const baseUrl = process.env.SITE_URL || "http://127.0.0.1:4173";
mkdirSync("screenshots", { recursive: true });

async function launchBrowser() {
  const args = ["--no-sandbox", "--disable-setuid-sandbox"];
  if (process.env.CHROME_PATH) {
    return chromium.launch({ executablePath: process.env.CHROME_PATH, args });
  }
  try {
    return await chromium.launch({ channel: "chrome", args });
  } catch {
    return chromium.launch({ args });
  }
}

async function revealPage(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const step = Math.max(window.innerHeight - 80, 200);
    const height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y);
      await delay(120);
    }
    window.scrollTo(0, 0);
    await delay(200);
  });
}

const browser = await launchBrowser();

try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    for (const file of pages) {
      const url = `${baseUrl}/${file}`;
      await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
      if (file === "heathen-calendar-v1.html") {
        await page.waitForSelector("#view-root", { state: "visible", timeout: 30000 });
      }
      await page.addStyleTag({
        content: ".reveal { opacity: 1 !important; transform: none !important; }",
      });
      await revealPage(page);
      const out = `screenshots/${file.replace(/\.html$/, "")}-${viewport.name}.png`;
      await page.screenshot({ path: out, fullPage: true });
      console.log(`Wrote ${out}`);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
