/**
 * Captura viewport de un proyecto publicado → public/home/hero-dev.webp
 * Uso: node scripts/capture-hero.mjs (desde frontend/)
 */
import { chromium } from "../../../ikarosmenbarbershop/node_modules/playwright/index.mjs";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "../public/home");
const DEST = path.join(outDir, "hero-dev.webp");
const URL = "https://www.loscerrajerosmadrid.es";
const VIEWPORT = { width: 1280, height: 800 };

async function dismissOverlays(page) {
  const labels = [
    /Aceptar todas/i,
    /Aceptar/i,
    /Acepto/i,
    /Accept all/i,
    /Accept/i,
    /Descartar todas/i,
    /Rechazar/i,
    /Entendido/i,
  ];
  for (const name of labels) {
    try {
      const el = page.getByRole("button", { name }).first();
      if (await el.isVisible({ timeout: 600 })) {
        await el.click({ timeout: 1500 });
        await page.waitForTimeout(500);
        break;
      }
    } catch {
      /* ignore */
    }
  }
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 1,
  locale: "es-ES",
});

try {
  const page = await context.newPage();
  console.log(`Capturando ${URL} → hero-dev.webp`);
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2500);
  await dismissOverlays(page);
  await page.waitForTimeout(500);
  const png = await page.screenshot({ type: "png", fullPage: false });
  const webp = await sharp(png).webp({ quality: 82 }).toBuffer();
  await sharp(webp).toFile(DEST);
  console.log(`OK ${DEST} (${webp.length} bytes)`);
  await page.close();
} finally {
  await browser.close();
}
