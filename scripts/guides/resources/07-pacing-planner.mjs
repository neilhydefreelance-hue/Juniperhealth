import { page, wide, box, lined, table, ul, cols } from '../lib/template.mjs';
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const week = (n) => wide(`Week ${n}`, 'My pacing plan', `
  <p class="small">Plan a mix of activities and rest. Mark each activity <strong>H</strong> (high energy), <strong>M</strong> (medium) or <strong>L</strong> (low). Score your energy and symptoms at the end of each day, 0 to 10.</p>
  <table class="fill plan"><thead><tr><th scope="col">Day</th><th scope="col">Morning</th><th scope="col">Afternoon</th><th scope="col">Evening</th><th scope="col">Rest breaks</th><th scope="col">Energy, 0 to 10</th><th scope="col">Symptoms, 0 to 10</th></tr></thead>
  <tbody>${DAYS.map((d) => `<tr><td><strong>${d}</strong></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>`);

export default {
  slug: 'pacing-planner',
  title: 'My pacing and energy planner',
  short: 'Pacing and energy planner',
  description: 'A printable planner to help manage energy with pacing, for long-term conditions such as ME/CFS, long COVID, fibromyalgia, lupus and hypermobility.',
  lead: 'A simple planner to help you <strong>manage your energy</strong> and avoid crashes. For conditions such as <strong>ME/CFS</strong>, <strong>long COVID</strong>, <strong>fibromyalgia</strong>, <strong>lupus</strong>, <strong>hypermobility</strong> and many others. Find your limits, plan your week and track what helps.',
  badges: ['How pacing works', 'Energy list', '4 weekly plans', 'Crash tracker'],
  eyebrow: 'Free printable planner',
  css: `table.plan td { height: 20mm; } table.plan td:first-child { width: 26mm; } table.plan th:nth-child(6), table.plan th:nth-child(7) { width: 22mm; }`,
  body: [
    page('Start here', 'What is pacing?', `
      <p><strong>Pacing</strong> means doing a steady amount each day, within your limits, with rest built in. It helps you avoid the "boom and bust" cycle, where you do a lot on a good day and then crash for days afterwards.</p>
      ${cols(`<h3>How to start</h3>${ul(['<strong>Find your baseline.</strong> For a week or two, note what you can do on most days <strong>without</strong> making your symptoms worse the next day.', '<strong>Plan to stay within it</strong>, even on good days. Leave some energy in reserve.', '<strong>Break tasks up</strong> into smaller parts, with rest in between.', '<strong>Rest before</strong> you feel exhausted, not after.', '<strong>Only increase slowly</strong>, and only when your symptoms are stable. If you crash, go back to your earlier level.'])}`,
      `<h3>What counts as energy</h3>${ul(['<strong>Physical</strong>: washing, cooking, walking, standing.', '<strong>Mental</strong>: reading, screens, paperwork, concentrating.', '<strong>Emotional</strong>: stress, difficult conversations, busy places.', '<strong>Sensory</strong>: noise, bright lights, crowds.'])}<h3>Real rest</h3><p>Lying down in a quiet, dim room, without screens or noise. Stopping one task to do another is not rest.</p>`)}
      ${box('<p>Pacing is not a cure, and it is different for everyone. If you have <strong>ME/CFS</strong>, do not follow a plan that steadily increases exercise by fixed amounts. Ask your GP or specialist team for advice, and read our condition guides at juniperhealth.info.</p>', 'care')}
    `),
    page('My energy list', 'How much energy things take', `
      <p class="small">Write activities in each column. Everyone is different, so a low energy task for one person can be high energy for another.</p>
      ${table(['High energy (H)', 'Medium energy (M)', 'Low energy (L)', 'Things that restore me'], Array.from({ length: 10 }, () => ['', '', '', '']), 'fill')}
      ${lined('My baseline: what I can do on most days without a crash', 30)}
    `),
    week(1), week(2), week(3), week(4),
    page('Crash tracker', 'When I overdid it', `
      <p class="small">If you crash, write it down. Over time, you may spot patterns and warning signs.</p>
      ${table(['Date', 'What I did before', 'Symptoms and how long it lasted', 'What helped', 'What I will do differently'], Array.from({ length: 7 }, () => ['', '', '', '', '']), 'fill tall')}
      ${lined('My early warning signs', 26)}
    `),
  ].join(''),
};
