#!/usr/bin/env node
/**
 * One-off asset generator: renders 1200×630 PNG Open Graph images (social networks do not accept SVG)
 * into public/og/. Requires Playwright's Chromium (`npx playwright install chromium`).
 *   node scripts/generate-og.mjs
 */
import { build } from "vite";
import { mkdir, rm, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const root = resolve(import.meta.dirname, "..");
const tmp = join(root, "node_modules", ".og-tmp");
await build({ root, logLevel: "error", build: { ssr: join(root, "scripts/og-entry.tsx"), outDir: tmp, emptyOutDir: true } });
const { KEYS, svg } = await import(pathToFileURL(join(tmp, "og-entry.js")).href);

const fontData = {};
const fontCss = (pkg, file) => fontData[file];
for (const [pkg, file] of [["@fontsource/cormorant-garamond", "cormorant-garamond-latin-400-normal.woff2"], ["@fontsource/cormorant-garamond", "cormorant-garamond-latin-400-italic.woff2"], ["@fontsource-variable/dm-sans", "dm-sans-latin-wght-normal.woff2"]]) {
  fontData[file] = `data:font/woff2;base64,${(await readFile(join(root, "node_modules", pkg, "files", file))).toString("base64")}`;
}
const page = (illustration, title, eyebrow) => `<!doctype html><html><head><style>
@font-face{font-family:Cormorant;src:url(${fontCss("@fontsource/cormorant-garamond", "cormorant-garamond-latin-400-normal.woff2")})}
@font-face{font-family:Cormorant;font-style:italic;src:url(${fontCss("@fontsource/cormorant-garamond", "cormorant-garamond-latin-400-italic.woff2")})}
@font-face{font-family:DMSans;src:url(${fontCss("@fontsource-variable/dm-sans", "dm-sans-latin-wght-normal.woff2")})}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#173b3a;color:#f5f1e8;font-family:Cormorant,serif;position:relative;overflow:hidden}
.frame{position:absolute;inset:28px;border:1px solid rgba(195,167,121,.35)}
.glow{position:absolute;inset:0;background:radial-gradient(60% 70% at 78% 45%,rgba(168,184,170,.28),transparent 70%)}
.text{position:absolute;left:84px;top:96px;width:620px}
.eyebrow{font-family:DMSans,sans-serif;letter-spacing:.22em;text-transform:uppercase;font-size:18px;color:#c3a779}
h1{font-weight:400;font-size:${title.length > 40 ? 64 : 82}px;line-height:1.02;margin-top:28px}
.name{position:absolute;left:84px;bottom:80px;font-size:34px}.name i{color:#c3a779}
.role{font-family:DMSans,sans-serif;font-size:18px;color:rgba(248,246,240,.7);margin-top:6px;letter-spacing:.04em}
.art{position:absolute;right:70px;top:85px;width:440px;height:440px;color:#c3a779}
.art svg{width:100%;height:100%}
</style></head><body><div class="glow"></div><div class="frame"></div>
<div class="text"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1></div>
<div class="name">Dr. C. Marudhamani <i>BDS, MDS</i><div class="role">Consultant Oral &amp; Maxillofacial Surgeon · Erode</div></div>
<div class="art">${illustration}</div></body></html>`;

const out = join(root, "public", "og");
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const shots = [
  ["og-image", "tooth", "Experience. <i>Precision.</i> Compassion.", "Professional Portfolio"],
  ...KEYS.map((k) => [`og/${k}`, k, { tooth: "Oral Health", implant: "Dental Implantology", wisdom: "Wisdom Tooth Surgery", trauma: "Maxillofacial Trauma", pathology: "Oral Pathology", tmj: "TMJ Management", orthognathic: "Corrective Jaw Surgery", infection: "Orofacial Infections" }[k], "Dental Journal · Expertise"]),
];
for (const [file, key, title, eyebrow] of shots) {
  await tab.setContent(page(svg(key), title, eyebrow), { waitUntil: "load" });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(root, "public", `${file}.png`), type: "png" });
}
// Apple touch icon (180×180) from the monogram.
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(`<style>@font-face{font-family:C;font-style:italic;src:url(${fontData["cormorant-garamond-latin-400-italic.woff2"]})}body{margin:0;width:180px;height:180px;background:#173b3a;display:flex;align-items:center;justify-content:center}div{position:absolute;inset:12px;border:1.5px solid rgba(195,167,121,.6)}span{font:italic 84px C,serif;color:#c3a779}</style><div></div><span>CM</span>`);
await icon.evaluate(() => document.fonts.ready);
await icon.screenshot({ path: join(root, "public", "apple-touch-icon.png") });
await browser.close();
await rm(tmp, { recursive: true, force: true });
console.log(`✓ ${shots.length} Open Graph images written to public/`);
