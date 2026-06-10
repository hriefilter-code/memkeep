// Screenshot script for MemoryKeeper.id landing page
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const OUT = "/workspace/memorykeeper/screenshots";
fs.mkdirSync(OUT, { recursive: true });

const SECTIONS = [
  { id: "hero", name: "01-hero" },
  { id: "layanan", name: "02-layanan" },
  { id: "produk-fisik", name: "03-produk-fisik" },
  { id: "cara-kerja", name: "04-cara-kerja" },
  { id: "mulai", name: "05-cta" },
];

(async () => {
  const browser = await chromium.launch({
    executablePath: "/root/.cache/ms-playwright/chromium-1223/chrome-linux/chrome",
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  // Desktop
  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const dPage = await desktop.newPage();
  dPage.on("console", (msg) => {
    if (msg.type() === "error") console.log("CONSOLE ERR:", msg.text());
  });
  dPage.on("pageerror", (err) => console.log("PAGE ERR:", err.message));
  await dPage.goto("http://localhost:3000/", { waitUntil: "networkidle", timeout: 60000 });
  // Force-run animations by scrolling through page so framer-motion's whileInView triggers
  await dPage.evaluate(async () => {
    await new Promise((r) => setTimeout(r, 500));
    window.scrollTo(0, 0);
  });
  await dPage.waitForTimeout(2500);

  // Full page
  await dPage.screenshot({
    path: path.join(OUT, "desktop-full.png"),
    fullPage: true,
  });
  console.log("✓ desktop-full.png");

  // Each section
  for (const s of SECTIONS) {
    try {
      const el = await dPage.$(`#${s.id}`);
      if (el) {
        await el.scrollIntoViewIfNeeded();
        await dPage.waitForTimeout(1500);
        await el.screenshot({ path: path.join(OUT, `desktop-${s.name}.png`) });
        console.log(`✓ desktop-${s.name}.png`);
      }
    } catch (e) {
      console.log(`✗ ${s.id}: ${e.message}`);
    }
  }

  // Mobile
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mPage = await mobile.newPage();
  await mPage.goto("http://localhost:3000/", { waitUntil: "networkidle", timeout: 60000 });
  await mPage.waitForTimeout(2500);

  await mPage.screenshot({
    path: path.join(OUT, "mobile-full.png"),
    fullPage: true,
  });
  console.log("✓ mobile-full.png");

  for (const s of SECTIONS) {
    try {
      const el = await mPage.$(`#${s.id}`);
      if (el) {
        await el.scrollIntoViewIfNeeded();
        await mPage.waitForTimeout(1200);
        await el.screenshot({ path: path.join(OUT, `mobile-${s.name}.png`) });
        console.log(`✓ mobile-${s.name}.png`);
      }
    } catch (e) {
      console.log(`✗ mobile ${s.id}: ${e.message}`);
    }
  }

  await browser.close();
  console.log("\nDone.");
})();
