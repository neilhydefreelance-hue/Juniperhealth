// Shared template for Juniper Health printable guides.
// Each guide in scripts/guides/resources/ exports { slug, title, short, lead, badges, body }.
// Plain English, no em or en dashes.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = new URL('../../../', import.meta.url);
const file = (p) => new URL(p, root).href;
const read = (p) => readFileSync(new URL(p, root), 'utf8');
export const settings = JSON.parse(read('src/data/settings.json'));
const plant = read('src/assets/plant.svg');
export const updated = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

/* ---------- small helpers for guide bodies ---------- */
export const page = (eyebrow, title, inner, cls = 'page') => `<section class="${cls}"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${inner}</section>`;
export const wide = (eyebrow, title, inner) => page(eyebrow, title, inner, 'page wide');
export const box = (inner, kind = '') => `<div class="box${kind ? ` box--${kind}` : ''}">${inner}</div>`;
export const lined = (label, mm = 30) => `<div class="lined" style="height:${mm}mm"><p class="lined__label">${label}</p></div>`;
export const check = (items) => `<ul class="check">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const ol = (items) => `<ol class="steps">${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
export const table = (head, rows, cls = '') => `<table class="${cls}">${head ? `<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
export const blank = (head, n, cls = 'fill') => table(head, Array.from({ length: n }, () => head.map(() => '')), cls);
export const field = (label) => `<div class="field"><span>${label}</span></div>`;
export const fields = (labels) => `<div class="fields">${labels.map(field).join('')}</div>`;
export const example = (title, text) => `<figure class="example"><figcaption>${title}</figcaption><blockquote>${text}</blockquote></figure>`;
export const letter = (title, lines) => `<div class="letter"><p class="letter__title">${title}</p>${lines.map((l) => `<p>${l}</p>`).join('')}</div>`;
export const cols = (a, b) => `<div class="cols"><div>${a}</div><div>${b}</div></div>`;

const HELP = `
<table class="help"><tbody>
  <tr><td><strong>Citizens Advice</strong> (free help with forms and challenges)</td><td>England: 0800 144 8848<br>Wales: 0800 702 2020<br>citizensadvice.org.uk</td></tr>
  <tr><td><strong>Turn2us</strong> (benefits information and grants)</td><td>turn2us.org.uk</td></tr>
  <tr><td><strong>Your local council</strong></td><td>Many have a free welfare rights service</td></tr>
  <tr><td><strong>Samaritans</strong> (if you are struggling)</td><td>116 123, free, day or night</td></tr>
</tbody></table>`;

const CSS = `
@font-face { font-family: 'Lexend'; src: url('${file('public/fonts/lexend.woff2')}') format('woff2'); font-weight: 100 900; }
@font-face { font-family: 'Atkinson'; src: url('${file('public/fonts/atkinson-next.woff2')}') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Atkinson'; src: url('${file('public/fonts/atkinson-next-italic.woff2')}') format('woff2'); font-weight: 200 800; font-style: italic; }
:root { --purple:#5B3494; --night:#2E1A52; --lavender:#8556B8; --mist:#F5F0FB; --leaf:#1F7A5C; --marigold:#F2B441; --ink:#1E1B26; --slate:#524C63; --amber:#8A5A00; --amber-bg:#FFF4DB; --line:#DCD3EA; }
@page { size: A4; margin: 15mm 15mm 17mm;
  @bottom-left { content: "Juniper Health \\00B7  __SHORT__"; font: 8.5pt 'Atkinson', sans-serif; color: #524C63; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8.5pt 'Atkinson', sans-serif; color: #524C63; } }
@page cover { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
@page land { size: A4 landscape; margin: 12mm 13mm 14mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 11pt/1.5 'Atkinson', sans-serif; color: var(--ink); }
h1, h2, h3, .eyebrow, th, .badge, .lined__label, .field span, figcaption, .letter__title, .code { font-family: 'Lexend', sans-serif; }
h1, h2, h3 { color: var(--night); line-height: 1.2; margin: 0 0 .5em; }
h2 { font-size: 19pt; font-weight: 600; }
h3 { font-size: 12.5pt; font-weight: 600; margin-top: 1em; break-after: avoid; }
p, ul, ol { margin: 0 0 .65em; }
ul, ol { padding-left: 1.2em; }
li { margin-bottom: .3em; }
a { color: var(--purple); }
strong { color: var(--night); }
.eyebrow { color: var(--lavender); font-size: 9pt; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; margin-bottom: .3em; }
.page { break-before: page; }
.wide { page: land; }
.small { font-size: 9.5pt; color: var(--slate); }
.box { background: var(--mist); border-radius: 10px; padding: 10px 14px; margin: .8em 0; break-inside: avoid; }
.box > :last-child { margin-bottom: 0; }
.box--care { background: var(--amber-bg); border-left: 5px solid var(--amber); }
.box--good { background: #E6F3EE; border-left: 5px solid var(--leaf); }
.box--danger { background: #FDECEC; border-left: 5px solid #A12A2A; }
.box h3 { margin-top: 0; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; }
.cols > div > h3:first-child { margin-top: .3em; }
.cover { page: cover; height: 297mm; padding: 26mm 22mm 20mm; display: flex; flex-direction: column; background: #fff; border-top: 6mm solid var(--purple); }
.cover__brand { display: flex; align-items: center; gap: 12px; font: 600 15pt 'Lexend', sans-serif; color: var(--night); }
.cover__brand img { width: 64px; height: 64px; border-radius: 50%; }
.cover h1 { font-size: 36pt; font-weight: 700; margin: 4mm 0 8mm; letter-spacing: -.01em; }
.cover .lead { font-size: 14.5pt; color: var(--slate); max-width: 150mm; }
.badges { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9mm; }
.badge { border: 1.5px solid var(--lavender); color: var(--purple); border-radius: 999px; padding: 6px 14px; font-size: 10pt; }
.cover__plant { width: 70mm; height: 70mm; color: #EFE9F7; margin: auto 0 0 auto; }
.cover__foot { border-top: 1px solid var(--line); padding-top: 5mm; font-size: 10pt; color: var(--slate); display: flex; justify-content: space-between; }
table { width: 100%; border-collapse: collapse; font-size: 9.5pt; margin: .4em 0 1em; break-inside: avoid; }
th { background: var(--night); color: #fff; text-align: left; font-weight: 500; padding: 5px 8px; }
td { border-bottom: 1px solid var(--line); padding: 5px 8px; vertical-align: top; }
tr:nth-child(even) td { background: #FBF9FE; }
table.fill td { height: 11mm; border: 1px solid var(--line); background: #fff !important; }
table.fill.tall td { height: 17mm; }
table.fill.short td { height: 8mm; }
table.fill.xtall td { height: 29mm; }
table.rates td:last-child, table.rates td:nth-child(2) { white-space: nowrap; }
table.rates td:last-child { font-weight: 700; color: var(--purple); }
.lined { border: 1px solid var(--line); border-radius: 8px; padding: 5px 10px; margin: 0 0 3mm; break-inside: avoid;
  background-image: repeating-linear-gradient(transparent 0 7mm, var(--line) 7mm calc(7mm + 1px)); background-position: 0 9mm; }
.lined__label { font-size: 8.5pt; font-weight: 600; color: var(--lavender); margin: 0; }
.fields { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 6mm; margin: .4em 0 1em; }
.field { border-bottom: 1.5px solid var(--line); height: 12mm; display: flex; align-items: flex-start; }
.field span { font-size: 8.5pt; font-weight: 600; color: var(--lavender); }
.check { list-style: none; padding: 0; }
.check li { padding-left: 2em; position: relative; margin-bottom: .5em; break-inside: avoid; }
.check li::before { content: ""; position: absolute; left: 0; top: .1em; width: 1.05em; height: 1.05em; border: 2px solid var(--purple); border-radius: 4px; }
.steps { counter-reset: s; list-style: none; padding: 0; }
.steps > li { counter-increment: s; padding-left: 2.4em; position: relative; margin-bottom: .7em; }
.steps > li::before { content: counter(s); position: absolute; left: 0; top: -.05em; width: 1.7em; height: 1.7em; border-radius: 50%; background: var(--purple); color: #fff; font: 600 10pt/1.7em 'Lexend', sans-serif; text-align: center; }
.example { margin: 3mm 0; border-left: 5px solid var(--marigold); background: #FFFBF0; border-radius: 0 10px 10px 0; padding: 9px 13px; break-inside: avoid; }
.example figcaption { font-size: 8.5pt; font-weight: 600; color: var(--amber); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 3px; }
.example blockquote { margin: 0; font-style: italic; }
.letter { border: 1px solid var(--line); border-radius: 10px; padding: 12px 16px; margin: .6em 0 1em; font-size: 10.5pt; break-inside: avoid; }
.letter p { margin-bottom: .5em; }
.letter__title { font-size: 9pt; font-weight: 600; color: var(--lavender); text-transform: uppercase; letter-spacing: .06em; }
.gap { display: inline-block; min-width: 38mm; border-bottom: 1.5px solid #B9AED0; }
.card { border: 2px dashed var(--lavender); border-radius: 10px; width: 86mm; height: 54mm; padding: 6px 10px; font-size: 8.5pt; display: inline-block; vertical-align: top; margin: 0 4mm 4mm 0; break-inside: avoid; }
.card strong { font-family: 'Lexend', sans-serif; font-size: 9pt; color: var(--purple); }
.card .cl { border-bottom: 1px solid var(--line); height: 5.6mm; }
.back { background: var(--night); color: #EDE4F8; border-radius: 12px; padding: 12px 16px; margin-top: 5mm; font-size: 10pt; }
.back strong, .back h3 { color: #fff; }
.back a { color: #E3D4F7; }
`;

export async function renderGuide(g, browser) {
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${g.title}</title>
<meta name="author" content="${settings.tradingName}"><meta name="description" content="${g.description || g.title}"><style>${CSS.replace('__SHORT__', g.short.replace(/"/g, ''))}${g.css || ''}</style></head><body>
<section class="cover">
  <div class="cover__brand"><img src="${file('public/images/logo-512.webp')}" alt=""> Juniper Health</div>
  <p class="eyebrow" style="margin-top:30mm;margin-bottom:0">${g.eyebrow || 'Free printable guide'}</p>
  <h1>${g.title}</h1>
  <p class="lead">${g.lead}</p>
  <div class="badges">${g.badges.map((b) => `<span class="badge">${b}</span>`).join('')}</div>
  <div class="cover__plant">${plant}</div>
  <div class="cover__foot"><span>For England and Wales &middot; Updated ${updated}</span><span>juniperhealth.info</span></div>
</section>
${g.body}
<section class="page">
  <p class="eyebrow">You are not on your own</p>
  <h2>Free help</h2>
  ${g.help || ''}
  ${HELP}
  ${g.sources ? `<h3>Sources</h3><ul class="small">${g.sources.map(([l, u]) => `<li>${l}: ${u.replace('https://', '')}</li>`).join('')}</ul>` : ''}
  <div class="back">
    <h3 style="margin-top:0">About Juniper Health</h3>
    <p>Juniper Health gives clear, kind help with health conditions and disability benefits in England and Wales. It is run by ${settings.ownerName}, trading as ${settings.tradingName}. We are independent and are not part of the DWP or the NHS. This guide is general information, not legal, financial or medical advice. Rules and rates can change, so check GOV.UK or ask an adviser.</p>
    <p style="margin-bottom:0">Find more free guides and self-checks at <a href="https://juniperhealth.info/resources/">juniperhealth.info/resources</a> &middot; ${settings.email} &middot; Updated ${updated}</p>
  </div>
</section>
</body></html>`;
  const tmp = join(tmpdir(), `juniper-${g.slug}.html`);
  writeFileSync(tmp, html);
  mkdirSync(new URL('public/guides/', root), { recursive: true });
  const out = new URL(`public/guides/${g.slug}.pdf`, root).pathname;
  const p = await browser.newPage();
  await p.goto(pathToFileURL(tmp).href);
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  await p.close();
  const pages = (readFileSync(out).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  return { out, pages };
}

export async function withBrowser(fn) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try { return await fn(browser); } finally { await browser.close(); }
}
