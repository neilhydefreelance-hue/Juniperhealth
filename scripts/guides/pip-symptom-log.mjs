// Builds the printable PDF "My weekly PIP symptom log".
//   node scripts/guides/pip-symptom-log.mjs
// Writes public/guides/weekly-pip-symptom-log.pdf, which the site links to.
// The activity names come from the PIP self-check (src/lib/checker/pip.ts), so they always match.
// Plain English, no em or en dashes.
import { build } from 'esbuild';
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = new URL('../../', import.meta.url);
const file = (p) => new URL(p, root).href;
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const bundled = await build({ entryPoints: [new URL('src/lib/checker/pip.ts', root).pathname], bundle: true, format: 'esm', write: false, platform: 'node' });
const { pipChecker } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
const steps = Object.fromEntries(pipChecker.steps.map((s) => [s.id, s]));

const settings = JSON.parse(read('src/data/settings.json'));
const plant = read('src/assets/plant.svg');
const updated = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEKS = 4;

/** What to notice for each activity, in the same order as the self-check. */
const NOTE = {
  a1: 'Peeling, chopping, lifting pans, using the hob safely, forgetting food is cooking, or not cooking at all.',
  a2: 'Cutting up food, getting it to your mouth, chewing, swallowing, or forgetting or not wanting to eat.',
  a3: 'Remembering medicines, getting the dose right, help with treatment at home, and how long it took.',
  a4: 'Getting in and out of the bath or shower, washing your hair or lower body, or not washing unless prompted.',
  a5: 'Getting on and off the toilet, cleaning yourself, and any accidents or incontinence.',
  a6: 'Socks, shoes, buttons and zips, choosing clothes for the weather, or staying in night clothes.',
  a7: 'Hearing, speaking and understanding what people say, and whether someone helped you.',
  a8: 'Reading letters, signs or labels in normal print, and whether you understood them.',
  a9: 'Meeting people, anxiety, panic or distress, and whether you needed someone with you.',
  a10: 'Working out costs, handling change, paying bills, and whether someone helped or checked.',
  a11: 'Going out, getting lost, anxiety or panic on a journey, and whether you needed someone with you.',
  a12: 'How far you could walk before you had to stop, pain, breathlessness, falls, and any aids you used.',
};
const ACT = Object.keys(NOTE).map((id, i) => ({ id, n: i + 1, title: steps[id].title, part: i < 10 ? 'Daily living' : 'Mobility' }));

const CODES = [
  ['OK', 'I did it without any problems'],
  ['A', 'I needed an aid, such as a stool, rail, stick or pill box'],
  ['P', 'Someone had to prompt or remind me'],
  ['H', 'Someone had to help me or watch over me'],
  ['S', 'I could not do it safely, or I had an accident or a near miss'],
  ['T', 'It took me more than twice as long as it would take most people'],
  ['N', 'I could not do it at all, or did not do it because of my condition'],
];

/** Short versions of the codes for the key under each weekly grid. */
const KEY = [['OK', 'no problems'], ['A', 'needed an aid'], ['P', 'needed prompting'], ['H', 'needed help or someone watching'], ['S', 'not safe, an accident or a near miss'], ['T', 'took more than twice as long'], ['N', 'could not do it']];

const weekPages = Array.from({ length: WEEKS }, (_, w) => `
<section class="week">
  <div class="week__head">
    <div><p class="eyebrow">Week ${w + 1} of ${WEEKS}</p><h2>My week, activity by activity</h2></div>
    <p class="week__dates">Week starting: ________________</p>
  </div>
  <p class="small">Write one or more codes in each box. Leave it blank if you did not need to do that activity that day. Count the days with any code except OK in the last column.</p>
  <table class="grid">
    <thead><tr><th scope="col" class="grid__act">PIP activity</th>${DAYS.map((d) => `<th scope="col">${d}</th>`).join('')}<th scope="col" class="grid__count">Days with a problem</th></tr></thead>
    <tbody>
      ${ACT.map((a) => `<tr${a.n === 11 ? ' class="grid__mob"' : ''}><th scope="row"><span class="grid__n">${a.n}</span> ${a.title}</th>${DAYS.map(() => '<td></td>').join('')}<td class="grid__countcell">&nbsp;/ 7</td></tr>`).join('')}
      <tr class="grid__extra"><th scope="row">Pain, 0 to 10</th>${DAYS.map(() => '<td></td>').join('')}<td class="grid__shade"></td></tr>
      <tr class="grid__extra"><th scope="row">Tiredness, 0 to 10</th>${DAYS.map(() => '<td></td>').join('')}<td class="grid__shade"></td></tr>
      <tr class="grid__extra"><th scope="row">Sleep: hours, and how well</th>${DAYS.map(() => '<td></td>').join('')}<td class="grid__shade"></td></tr>
      <tr class="grid__extra"><th scope="row">Mood or anxiety, 0 to 10</th>${DAYS.map(() => '<td></td>').join('')}<td class="grid__shade"></td></tr>
      <tr class="grid__extra"><th scope="row">Good, OK or bad day?</th>${DAYS.map(() => '<td></td>').join('')}<td class="grid__shade"></td></tr>
    </tbody>
  </table>
  <p class="key">${KEY.map(([c, t]) => `<span><strong>${c}</strong> ${t}</span>`).join('')}</p>
</section>

<section class="page notes-page">
  <p class="eyebrow">Week ${w + 1} of ${WEEKS}</p>
  <h2>My notes for the week</h2>
  <p class="small">Write down real examples. Say what happened, who helped, how long it took and how you felt afterwards. One good example is worth more than a long list.</p>
  <div class="daynotes">${DAYS.map((d) => `<div class="daynote"><p class="daynote__day">${d}</p></div>`).join('')}</div>
  <div class="summary">
    <h3>This week in summary</h3>
    <div class="summary__grid">
      <div class="lined"><p class="lined__label">Activities I had problems with on 4 or more days</p></div>
      <div class="lined"><p class="lined__label">Flare-ups, falls, accidents or near misses</p></div>
      <div class="lined"><p class="lined__label">Appointments, tests or medicine changes</p></div>
      <div class="lined"><p class="lined__label">Anything else I want to remember</p></div>
    </div>
  </div>
</section>`).join('');

const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>My weekly PIP symptom log</title>
<meta name="author" content="${settings.tradingName}">
<meta name="description" content="A printable 4 week symptom log based on the 12 PIP activities, for people in England and Wales.">
<style>
@font-face { font-family: 'Lexend'; src: url('${file('public/fonts/lexend.woff2')}') format('woff2'); font-weight: 100 900; }
@font-face { font-family: 'Atkinson'; src: url('${file('public/fonts/atkinson-next.woff2')}') format('woff2'); font-weight: 200 800; }
:root {
  --purple: #5B3494; --night: #2E1A52; --lavender: #8556B8; --mist: #F5F0FB;
  --leaf: #1F7A5C; --marigold: #F2B441; --ink: #1E1B26; --slate: #524C63; --amber: #8A5A00; --amber-bg: #FFF4DB; --line: #DCD3EA;
}
@page {
  size: A4; margin: 15mm 15mm 17mm;
  @bottom-left { content: "Juniper Health \\00B7  My weekly PIP symptom log"; font: 8.5pt 'Atkinson', sans-serif; color: #524C63; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8.5pt 'Atkinson', sans-serif; color: #524C63; }
}
@page cover { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
@page wide { size: A4 landscape; margin: 11mm 12mm 13mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 11pt/1.5 'Atkinson', sans-serif; color: var(--ink); }
h1, h2, h3, .eyebrow, th, .badge, .daynote__day, .lined__label, .key strong, .code { font-family: 'Lexend', sans-serif; }
h1, h2, h3 { color: var(--night); line-height: 1.2; margin: 0 0 .5em; }
h2 { font-size: 20pt; font-weight: 600; }
h3 { font-size: 12.5pt; font-weight: 600; margin-top: 1em; }
p, ul, ol { margin: 0 0 .7em; }
ul, ol { padding-left: 1.2em; }
li { margin-bottom: .3em; }
a { color: var(--purple); }
strong { color: var(--night); }
.eyebrow { color: var(--lavender); font-size: 9pt; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; margin-bottom: .3em; }
.page { break-before: page; }
.lead { font-size: 13pt; color: var(--slate); }
.small { font-size: 9.5pt; color: var(--slate); }
.box { background: var(--mist); border-radius: 10px; padding: 11px 15px; margin: .9em 0; break-inside: avoid; }
.box > :last-child { margin-bottom: 0; }
.box--care { background: var(--amber-bg); border-left: 5px solid var(--amber); }
.box--good { background: #E6F3EE; border-left: 5px solid var(--leaf); }
.box h3 { margin-top: 0; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; }

/* Cover */
.cover { page: cover; height: 297mm; padding: 26mm 22mm 20mm; display: flex; flex-direction: column; background: #fff; border-top: 6mm solid var(--purple); }
.cover__brand { display: flex; align-items: center; gap: 12px; font: 600 15pt 'Lexend', sans-serif; color: var(--night); }
.cover__brand img { width: 64px; height: 64px; border-radius: 50%; }
.cover h1 { font-size: 38pt; font-weight: 700; margin: 4mm 0 8mm; letter-spacing: -.01em; }
.cover .lead { font-size: 15pt; max-width: 145mm; }
.badges { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9mm; }
.badge { border: 1.5px solid var(--lavender); color: var(--purple); border-radius: 999px; padding: 6px 14px; font-size: 10pt; }
.cover__plant { width: 70mm; height: 70mm; color: #EFE9F7; margin: auto 0 0 auto; }
.cover__foot { border-top: 1px solid var(--line); padding-top: 5mm; font-size: 10pt; color: var(--slate); display: flex; justify-content: space-between; }

/* Tables */
table { width: 100%; border-collapse: collapse; font-size: 9.5pt; margin: .4em 0 1em; break-inside: avoid; }
th { background: var(--night); color: #fff; text-align: left; font-weight: 500; padding: 5px 8px; }
td { border-bottom: 1px solid var(--line); padding: 5px 8px; vertical-align: top; }
tr:nth-child(even) td { background: #FBF9FE; }
.codes td:first-child { width: 14mm; }
.code { display: inline-block; min-width: 9mm; text-align: center; font-weight: 700; color: var(--purple); border: 1.5px solid var(--lavender); border-radius: 6px; padding: 1px 4px; }
.acts td:first-child { width: 58mm; font-weight: 600; color: var(--night); }
.acts .part td { background: var(--mist); font-family: 'Lexend', sans-serif; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .06em; color: var(--lavender); font-weight: 600; padding: 3px 8px; }
.rules { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin: .6em 0 1em; }
.rule { border: 1px solid var(--line); border-top: 4px solid var(--purple); border-radius: 8px; padding: 7px 10px; break-inside: avoid; font-size: 9.5pt; line-height: 1.4; }
.rule h3 { margin: 0 0 .2em; font-size: 11pt; }
.rule p:last-child { margin-bottom: 0; }

/* Weekly grid (landscape) */
.week { page: wide; break-before: page; }
.week__head { display: flex; justify-content: space-between; align-items: flex-end; }
.week__head h2 { font-size: 16pt; margin-bottom: .2em; }
.week__dates { font: 600 10pt 'Lexend', sans-serif; color: var(--night); margin-bottom: .4em; }
.week .small { margin-bottom: .3em; }
.grid { font-size: 8.5pt; margin: 0 0 2mm; table-layout: fixed; }
.grid th, .grid td { border: 1px solid var(--line); padding: 2px 5px; }
.grid thead th { text-align: center; padding: 3px; }
.grid thead th.grid__act { text-align: left; width: 70mm; }
.grid thead th.grid__count { width: 22mm; font-size: 7.5pt; line-height: 1.15; }
.grid tbody th { background: #fff; color: var(--night); font-weight: 500; height: 8.6mm; font-size: 8.5pt; }
.grid tbody td { background: #fff !important; }
.grid__n { display: inline-block; width: 5.5mm; height: 5.5mm; border-radius: 50%; background: var(--purple); color: #fff; font-size: 7.5pt; line-height: 5.5mm; text-align: center; margin-right: 3px; }
.grid__mob th, .grid__mob td { border-top: 2px solid var(--lavender); }
.grid__countcell { text-align: right; color: var(--slate); font-size: 8pt; vertical-align: middle; }
.grid__extra th { background: var(--mist) !important; }
.grid__extra:first-of-type th, .grid__extra:first-of-type td { border-top: 2px solid var(--night); }
.grid__shade { background: #F2EEF8 !important; }
.key { font-size: 8.5pt; color: var(--slate); display: flex; flex-wrap: wrap; gap: 2px 12px; margin: 0; }
.key strong { color: var(--purple); margin-right: 2px; }

/* Notes pages */
.daynotes { display: grid; grid-template-columns: 1fr; gap: 2.5mm; }
.daynote { border: 1px solid var(--line); border-radius: 8px; padding: 4px 10px; height: 21mm; break-inside: avoid;
  background-image: repeating-linear-gradient(transparent 0 6.5mm, var(--line) 6.5mm calc(6.5mm + 1px)); background-position: 0 6.5mm; }
.daynote__day { font-size: 9pt; font-weight: 600; color: var(--lavender); margin: 0; }
.summary h3 { margin-top: 4mm; }
.summary__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
.lined { border: 1px solid var(--line); border-radius: 8px; padding: 5px 10px; height: 27mm; break-inside: avoid;
  background-image: repeating-linear-gradient(transparent 0 6.5mm, var(--line) 6.5mm calc(6.5mm + 1px)); background-position: 0 10mm; }
.lined__label { font-size: 8.5pt; font-weight: 600; color: var(--lavender); margin: 0; }

/* Pulling it together */
.together td { height: 9mm; padding-top: 3px; padding-bottom: 3px; }
.together th:first-child { width: 55mm; }
.back { background: var(--night); color: #EDE4F8; border-radius: 12px; padding: 11px 15px; margin-top: 4mm; font-size: 10pt; }
.back strong, .back h3 { color: #fff; }
.back a { color: #E3D4F7; }
</style>
</head>
<body>

<section class="cover">
  <div class="cover__brand"><img src="${file('public/images/logo-512.webp')}" alt=""> Juniper Health</div>
  <p class="eyebrow" style="margin-top:30mm;margin-bottom:0">Free printable log</p>
  <h1>My weekly PIP symptom log</h1>
  <p class="lead">A simple way to record how your condition affects you <strong>day by day</strong>, using the <strong>12 activities</strong> that PIP is based on. Use it to remember your bad days, fill in your form, prepare for your assessment, or show that your needs have changed.</p>
  <div class="badges">
    <span class="badge">Based on the 12 PIP activities</span>
    <span class="badge">4 weeks to fill in</span>
    <span class="badge">Quick codes, no long writing</span>
    <span class="badge">Weekly and 4 week summary</span>
  </div>
  <div class="cover__plant">${plant}</div>
  <div class="cover__foot"><span>For England and Wales &middot; Updated ${updated}</span><span>juniperhealth.info</span></div>
</section>

<section class="page">
  <p class="eyebrow">Start here</p>
  <h2>How to use this log</h2>
  <p>PIP is not based on your diagnosis. It is based on how your condition affects <strong>12 everyday activities</strong>, on most days. A log written at the time is much more accurate than trying to remember months later.</p>
  <ol>
    <li><strong>Fill in the grid each evening.</strong> It only takes a few minutes. For each activity, write one or more of the codes below.</li>
    <li><strong>Write a few real examples</strong> on the notes page that follows each week.</li>
    <li><strong>Fill in the weekly summary</strong> at the end of each week.</li>
    <li><strong>After 4 weeks,</strong> use the last page to pull it all together.</li>
  </ol>
  <h3>The codes</h3>
  <table class="codes"><tbody>${CODES.map(([c, t]) => `<tr><td><span class="code">${c}</span></td><td>${t}</td></tr>`).join('')}</tbody></table>
  <p class="small">You can use more than one code in a box, for example <strong>H T</strong> if someone helped and it still took a long time. Leave a box blank if you did not need to do that activity that day.</p>
  <h3>The rules that matter</h3>
  <div class="rules">
    <div class="rule"><h3>Most days</h3><p>PIP looks at how you are on <strong>more than half the days</strong> over a year. In a week, that is <strong>4 or more days out of 7</strong>. The last column on each grid helps you count.</p></div>
    <div class="rule"><h3>Reliably</h3><p>You can only count as able to do something if you can do it <strong>safely</strong>, <strong>well enough</strong>, <strong>as often as you need to</strong> and in a <strong>reasonable time</strong>, no more than twice as long as most people.</p></div>
    <div class="rule"><h3>Bad days count</h3><p>Fill it in on good days and bad days. If you have good days, say what they cost you, such as needing to rest for the next day.</p></div>
    <div class="rule"><h3>How you feel afterwards</h3><p>If doing something leaves you in pain, exhausted or unable to do anything else, that matters. Note it.</p></div>
  </div>
  <div class="box box--good">
    <p><strong>Using it as evidence.</strong> You can send a copy with your PIP form, at a review, or with a mandatory reconsideration. Write your <strong>name</strong> and <strong>National Insurance number</strong> on every page you send, and keep the original.</p>
  </div>
</section>

<section class="page">
  <p class="eyebrow">The 12 PIP activities</p>
  <h2>What to notice for each activity</h2>
  <p class="small">The numbers match the rows on your weekly grid, our PIP self-check, and the questions on the PIP form (question 3 is activity 1, up to question 14 for activity 12).</p>
  <table class="acts">
    <tbody>
      <tr class="part"><td colspan="2">Daily living</td></tr>
      ${ACT.filter((a) => a.part === 'Daily living').map((a) => `<tr><td><span class="grid__n">${a.n}</span> ${a.title}</td><td>${NOTE[a.id]}</td></tr>`).join('')}
      <tr class="part"><td colspan="2">Mobility</td></tr>
      ${ACT.filter((a) => a.part === 'Mobility').map((a) => `<tr><td><span class="grid__n">${a.n}</span> ${a.title}</td><td>${NOTE[a.id]}</td></tr>`).join('')}
    </tbody>
  </table>
  <div class="box">
    <p><strong>Only write what is true.</strong> Do not try to make things sound better or worse than they are. An honest, detailed log is the most useful evidence you can have.</p>
  </div>
  <p class="small">This log is yours. Keep it somewhere safe, as it contains personal health information. Read our free guide to the PIP activities and try the PIP self-check at juniperhealth.info. Nothing you enter in the self-check leaves your device.</p>
</section>

${weekPages}

<section class="page">
  <p class="eyebrow">After 4 weeks</p>
  <h2>Pulling it together</h2>
  <p class="small">For each activity, write how many of the 4 weeks you had problems on 4 or more days, and the help you usually needed. This gives you a clear picture to use on your form or at your assessment.</p>
  <table class="together">
    <thead><tr><th scope="col">Activity</th><th scope="col">Weeks with problems on 4 or more days</th><th scope="col">What usually happens, and the help I need</th></tr></thead>
    <tbody>${ACT.map((a) => `<tr><td><span class="grid__n">${a.n}</span> ${a.title}</td><td></td><td></td></tr>`).join('')}</tbody>
  </table>
  <div class="box box--care">
    <p><strong>If you already get PIP</strong> and your needs have changed, you must tell the DWP straight away on the PIP enquiry line: <strong>0800 121 4433</strong> (Relay UK: 18001 then 0800 121 4433), Monday to Friday, 9am to 5pm. Your award could go up, stay the same, go down or stop, so get free advice first if you are unsure.</p>
  </div>
  <div class="back">
    <h3 style="margin-top:0">Free help</h3>
    <p><strong>Citizens Advice</strong> England 0800 144 8848, Wales 0800 702 2020 &middot; <strong>Turn2us</strong> turn2us.org.uk &middot; If you are struggling, <strong>Samaritans</strong> are free on 116 123, day or night.</p>
    <p style="margin-bottom:0">Juniper Health is run by ${settings.ownerName}, trading as ${settings.tradingName}. We are independent and not part of the DWP or the NHS. This log is general information, not legal or medical advice. Find our PIP guides and free self-check at <a href="https://juniperhealth.info/benefits/pip/">juniperhealth.info/benefits/pip</a> &middot; Updated ${updated}</p>
  </div>
</section>

</body>
</html>`;

const tmp = join(tmpdir(), 'juniper-pip-symptom-log.html');
writeFileSync(tmp, html);
mkdirSync(new URL('public/guides/', root), { recursive: true });
const out = new URL('public/guides/weekly-pip-symptom-log.pdf', root).pathname;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage();
await page.goto(pathToFileURL(tmp).href);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
await browser.close();
console.log(`Wrote ${out}`);
