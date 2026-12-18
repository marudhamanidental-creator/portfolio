/**
 * Builds the A4 professional profile PDF from the same content as the website,
 * so the download can never drift from the published profile.
 */
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const NAVY = rgb(23 / 255, 59 / 255, 58 / 255);
const NAVY_DEEP = rgb(17 / 255, 46 / 255, 45 / 255);
const GOLD = rgb(195 / 255, 167 / 255, 121 / 255);
const GOLD_DEEP = rgb(122 / 255, 98 / 255, 56 / 255);
const IVORY = rgb(245 / 255, 241 / 255, 232 / 255);
const CHARCOAL = rgb(41 / 255, 45 / 255, 44 / 255);
const SLATE = rgb(90 / 255, 96 / 255, 94 / 255);
const LINE = rgb(220 / 255, 213 / 255, 198 / 255);

/** Standard PDF fonts use WinAnsi; replace anything outside it. */
const clean = (s) => String(s ?? "").replace(/[→←]/g, "-").replace(/[^\x20-\x7E -ÿ–—‘’“”•…]/g, "");

export async function generateProfilePdf(content, siteUrl) {
  const { profile: p, qualifications: q, expertise: ex } = content;
  const doc = await PDFDocument.create();
  doc.setTitle(`${p.name} — Professional Profile`);
  doc.setAuthor(p.name);
  doc.setSubject(`${p.qualifications} · ${p.designation}`);
  doc.setKeywords(["Oral and Maxillofacial Surgeon", "Erode", p.name]);
  doc.setCreator(siteUrl);

  const PAGE = [595.28, 841.89];
  let page = doc.addPage(PAGE);
  const { width: W, height: H } = page.getSize();
  const F = {
    serif: await doc.embedFont(StandardFonts.TimesRoman),
    serifItalic: await doc.embedFont(StandardFonts.TimesRomanItalic),
    sans: await doc.embedFont(StandardFonts.Helvetica),
    sansBold: await doc.embedFont(StandardFonts.HelveticaBold),
  };
  const M = 44;
  const FOOTER_H = 42;
  const BOTTOM = FOOTER_H + 18;

  const text = (s, x, y, size, font = F.sans, color = CHARCOAL, opts = {}) => page.drawText(clean(s), { x, y, size, font, color, ...opts });
  const spaced = (s, x, y, size, font, color, tracking = 1.6) => {
    let cx = x;
    for (const ch of clean(s).toUpperCase()) {
      page.drawText(ch, { x: cx, y, size, font, color });
      cx += font.widthOfTextAtSize(ch, size) + tracking;
    }
    return cx;
  };
  const wrap = (s, font, size, maxW) => {
    const words = clean(s).split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      const t = cur ? `${cur} ${w}` : w;
      if (font.widthOfTextAtSize(t, size) > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  };
  const paraHeight = (s, size, font, maxW, leading = 1.45) => wrap(s, font, size, maxW).length * size * leading;
  const para = (s, x, y, size, font, color, maxW, leading = 1.45) => {
    const lines = wrap(s, font, size, maxW);
    lines.forEach((l, i) => text(l, x, y - i * size * leading, size, font, color));
    return y - lines.length * size * leading;
  };
  const heading = (label, x, y, w) => {
    spaced(label, x, y, 7.5, F.sansBold, GOLD_DEEP, 1.4);
    page.drawLine({ start: { x, y: y - 6 }, end: { x: x + w, y: y - 6 }, thickness: 0.5, color: LINE });
    return y - 22;
  };
  const footer = () => {
    page.drawRectangle({ x: 0, y: 0, width: W, height: FOOTER_H, color: NAVY_DEEP });
    text(`${p.name}, ${p.qualifications}  ·  ${p.designation}`, M, 17, 8, F.sans, IVORY);
    const url = siteUrl.replace(/^https?:\/\//, "");
    text(url, W - M - F.sans.widthOfTextAtSize(url, 8), 17, 8, F.sans, GOLD);
    page.drawLine({ start: { x: M, y: FOOTER_H }, end: { x: M + 40, y: FOOTER_H }, thickness: 1.2, color: GOLD });
  };
  /** Continuation page: slim band, returns the starting y for content. */
  const continuationPage = () => {
    footer();
    page = doc.addPage(PAGE);
    page.drawRectangle({ x: 0, y: H - 64, width: W, height: 64, color: NAVY_DEEP });
    text(p.name, M, H - 40, 16, F.serif, IVORY);
    spaced("Professional Profile  ·  continued", W - M - 190, H - 37, 6.5, F.sansBold, GOLD, 1.2);
    return H - 104;
  };

  // ── Header band ──────────────────────────────────────────────
  const HB = 176;
  page.drawRectangle({ x: 0, y: H - HB, width: W, height: HB, color: NAVY_DEEP });
  page.drawRectangle({ x: M - 8, y: H - HB + 18, width: W - 2 * M + 16, height: HB - 36, borderColor: GOLD, borderWidth: 0.4, opacity: 0, borderOpacity: 0.35 });
  spaced("Professional Profile", M + 8, H - 56, 7.5, F.sansBold, GOLD, 2);
  text(p.name, M + 8, H - 92, 36, F.serif, IVORY);
  text(p.qualifications, M + 8, H - 114, 15, F.serifItalic, GOLD);
  text(p.designation, M + 8, H - 134, 10.5, F.sans, IVORY);
  text(`${p.contact.city}, ${p.contact.state}, ${p.contact.country}`, M + 8, H - 148, 9, F.sans, rgb(0.75, 0.78, 0.8));

  // Portrait: the .jpg twin of profile.portrait (4:5), else a monogram plate.
  const PW = 96, PH = 120, PX = W - M - PW - 8, PY = H - HB + 28;
  const jpg = p.portrait && resolve(import.meta.dirname, "../public", "." + p.portrait.src.replace(/\.\w+$/, ".jpg"));
  if (jpg && existsSync(jpg)) {
    const img = await doc.embedJpg(readFileSync(jpg));
    page.drawImage(img, { x: PX, y: PY, width: PW, height: PH });
    page.drawRectangle({ x: PX - 4, y: PY - 4, width: PW + 8, height: PH + 8, borderColor: GOLD, borderWidth: 0.6, borderOpacity: 0.7, opacity: 0 });
  } else {
    page.drawRectangle({ x: PX, y: PY, width: PW, height: PH, color: NAVY });
    page.drawRectangle({ x: PX + 6, y: PY + 6, width: PW - 12, height: PH - 12, borderColor: GOLD, borderWidth: 0.6, borderOpacity: 0.6, opacity: 0 });
    const mono = "CM";
    text(mono, PX + PW / 2 - F.serifItalic.widthOfTextAtSize(mono, 40) / 2, PY + PH / 2 - 12, 40, F.serifItalic, GOLD);
  }

  // ── Columns ──────────────────────────────────────────────────
  const LX = M, LW = 160, RX = M + LW + 30, RW = W - RX - M;
  let ly = H - HB - 36;
  let ry = H - HB - 36;

  // Left: academic journey
  ly = heading("Academic Journey", LX, ly, LW);
  for (const x of q) {
    text(`${x.startYear}–${x.endYear}`, LX, ly, 13, F.serifItalic, GOLD_DEEP);
    ly -= 16;
    text(`${x.abbreviation} — ${x.degree}`, LX, ly, 8.5, F.sansBold, NAVY);
    ly -= 12;
    if (x.specialization) { ly = para(x.specialization, LX, ly, 8.5, F.sans, CHARCOAL, LW) ; }
    ly = para(x.institution, LX, ly, 8.5, F.sans, SLATE, LW) - 12;
  }

  // Left: experience
  ly = heading("Experience", LX, ly - 4, LW);
  const years = new Date().getFullYear() - p.practiceSince;
  text(`${years}+`, LX, ly - 8, 30, F.serif, NAVY);
  text("years since specialist", LX + 58, ly + 4, 8, F.sans, SLATE);
  text(`qualification (${p.practiceSince})`, LX + 58, ly - 7, 8, F.sans, SLATE);
  ly -= 34;
  ly = para(`${p.designation}, ${p.contact.city}. Consultations at ${p.contact.affiliation.name}.`, LX, ly, 8.5, F.sans, CHARCOAL, LW) - 16;

  // Left: contact
  ly = heading("Contact", LX, ly, LW);
  for (const [k, v] of [["Phone", p.contact.phoneDisplay], ["Email", p.contact.email], ["Web", siteUrl.replace(/^https?:\/\//, "")], ["Location", `${p.contact.city}, ${p.contact.state}`]]) {
    spaced(k, LX, ly, 6.5, F.sansBold, SLATE, 1);
    ly -= 11;
    ly = para(v, LX, ly, 8.8, F.sans, NAVY, LW) - 7;
  }

  // Left: clinical interests
  ly = heading("Clinical Interests", LX, ly - 6, LW);
  for (const it of p.clinicalInterests) {
    if (ly < BOTTOM) break;
    ly = para(`·  ${it}`, LX, ly, 8.2, F.serifItalic, NAVY, LW, 1.3) - 3;
  }

  const ensure = (h) => { if (ry - h < BOTTOM) ry = continuationPage(); };

  // Right: biography
  ry = heading("Biography", RX, ry, RW);
  for (const b of p.biography) {
    ensure(paraHeight(b, 9, F.serif, RW, 1.38));
    ry = para(b, RX, ry, 9, F.serif, CHARCOAL, RW, 1.38) - 6;
  }

  // Right: areas of expertise (two columns, rows sized to their tallest cell)
  ensure(60);
  ry = heading("Areas of Expertise", RX, ry - 4, RW);
  const colW = (RW - 16) / 2;
  for (let i = 0; i < ex.length; i += 2) {
    const row = ex.slice(i, i + 2);
    const rowH = Math.max(...row.map((e) => 11 + paraHeight(e.summary, 7.2, F.sans, colW - 16, 1.3))) + 4;
    ensure(rowH);
    row.forEach((e, j) => {
      const cx = RX + j * (colW + 16);
      text(String(i + j + 1).padStart(2, "0"), cx, ry, 9, F.serifItalic, GOLD_DEEP);
      text(e.title, cx + 16, ry, 9, F.sansBold, NAVY);
      para(e.summary, cx + 16, ry - 11, 7.2, F.sans, SLATE, colW - 16, 1.3);
    });
    ry -= rowH;
  }
  ry -= 6;

  // Right: philosophy (two columns, like expertise)
  ensure(60);
  ry = heading("Clinical Philosophy", RX, ry, RW);
  for (let i = 0; i < p.philosophy.length; i += 2) {
    const row = p.philosophy.slice(i, i + 2);
    const rowH = Math.max(...row.map((ph) => 11 + paraHeight(ph.text, 7.2, F.sans, colW, 1.3))) + 4;
    ensure(rowH);
    row.forEach((ph, j) => {
      const cx = RX + j * (colW + 16);
      text(ph.title, cx, ry, 8.6, F.sansBold, NAVY);
      para(ph.text, cx, ry - 11, 7.2, F.sans, SLATE, colW, 1.3);
    });
    ry -= rowH;
  }

  // Right: verified achievements (only if supplied)
  const verified = [...p.achievements.map((a) => [a.title, [a.year, a.detail].filter(Boolean).join(" · ")]), ...p.activities.map((a) => [a.title, a.detail ?? ""])];
  if (verified.length) {
    ensure(60);
    ry = heading("Achievements & Activities", RX, ry - 4, RW);
    for (const [t, d] of verified) {
      ensure(11 + (d ? paraHeight(d, 8, F.sans, RW - 9) : 0));
      text(`•  ${t}`, RX, ry, 8.6, F.sansBold, NAVY);
      ry -= 11;
      if (d) ry = para(d, RX + 9, ry, 8, F.sans, SLATE, RW - 9) - 3;
    }
  }

  footer();

  return Buffer.from(await doc.save());
}
