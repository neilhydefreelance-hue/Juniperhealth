import { readFileSync } from 'node:fs';
import { page, box, lined, check, ol, table, blank, example, cols, ul } from '../lib/template.mjs';
const r = JSON.parse(readFileSync(new URL('../../../src/data/rates.json', import.meta.url), 'utf8'));
const m = (n) => `£${n.toFixed(2)}`;

const AREAS = [
  ['Getting in and out of bed or a chair', ['How long it takes, and whether you need someone to steady or lift you.', 'Whether you use a rail, riser chair or other aid, and whether you still struggle.', 'Falls or near falls when you stand up.']],
  ['Using the toilet', ['How often you go, day and night, and any help you need getting there, on and off, and cleaning yourself.', 'Accidents, pads or catheters, and help changing clothes or bedding.']],
  ['Washing, bathing and looking after your appearance', ['Getting in and out of the bath or shower, washing your hair and lower body, shaving or brushing teeth.', 'Whether you feel unsafe, have fallen, or avoid washing because it is too hard.']],
  ['Dressing and undressing', ['Buttons, zips, socks, shoes and bending down.', 'Whether you need reminding to change, or help choosing clothes for the weather.']],
  ['Eating and drinking', ['Cutting up food, getting it to your mouth, chewing, swallowing or choking.', 'Whether you forget to eat or drink, or need someone to encourage you.']],
  ['Medicines and treatment', ['Remembering what to take and when, opening packets, getting the dose right.', 'Help with inhalers, injections, eye drops, dressings, oxygen or exercises.']],
  ['Communicating', ['Hearing, speaking and understanding, using the phone or reading letters.', 'Whether someone needs to explain things to you or speak for you.']],
  ['Moving around indoors', ['Walking between rooms and using stairs, and whether you use a frame or stick indoors.', 'Falls, dizziness, breathlessness or pain, and needing someone nearby.']],
];

export default {
  slug: 'attendance-allowance-form-guide',
  title: 'How to fill in your Attendance Allowance form',
  short: 'Attendance Allowance form guide',
  description: 'A plain English guide to the Attendance Allowance claim form, for people over State Pension age in England and Wales.',
  lead: 'A plain English guide to the <strong>Attendance Allowance</strong> claim form, for people over State Pension age. What the form asks, what to write about, example answers, a day and night diary and a checklist before you send it.',
  badges: ['Help with personal care explained', 'Day and night', 'Example answers', 'Diary and checklist'],
  sources: [['GOV.UK, Attendance Allowance', 'https://www.gov.uk/attendance-allowance'], ['GOV.UK, Benefit and pension rates 2026 to 2027', 'https://www.gov.uk/government/publications/benefit-and-pension-rates-2026-to-2027']],
  help: `<table><tbody><tr><td><strong>Attendance Allowance helpline</strong></td><td>0800 731 0122<br>Textphone 0800 731 0317<br>Relay UK: 18001 then 0800 731 0122</td></tr><tr><td><strong>Age UK Advice</strong></td><td>0800 678 1602</td></tr><tr><td><strong>Independent Age</strong></td><td>0800 319 6789</td></tr></tbody></table>`,
  body: [
    page('Before you start', 'What Attendance Allowance is', `
      <p><strong>Attendance Allowance</strong> helps with the extra costs of needing care because of an illness or disability. It is for people who have reached <strong>State Pension age</strong>. It is not affected by your income or savings, and you do not have to spend it on care.</p>
      ${cols(`<h3>You may be able to get it if</h3>${ul(['you have reached State Pension age', 'you need help with <strong>personal care</strong>, or someone to <strong>keep an eye on you</strong> to stay safe', 'you have needed this for at least <strong>6 months</strong>, unless you are terminally ill', 'you live in England or Wales', 'you do not already get PIP or DLA'])}`,
      `<h3>The two rates (${r.taxYear})</h3>${table(['Rate', 'Weekly'], [['Lower rate: help or supervision during the <strong>day</strong>, or at <strong>night</strong>', m(r.aa.lower)], ['Higher rate: help or supervision <strong>day and night</strong>, or terminally ill', m(r.aa.higher)]], 'rates')}`)}
      ${box('<p><strong>It is about the help you need, not the help you get.</strong> If you live alone and struggle without help, you can still get Attendance Allowance.</p>', 'good')}
      <h3>Get the form</h3>
      ${ul(['claim <strong>online</strong> or download the form at GOV.UK', 'or ask for a paper form from the <strong>Attendance Allowance helpline</strong> on 0800 731 0122'])}
      <p>A form you ask for by phone is <strong>date stamped</strong>. If you send it back within <strong>6 weeks</strong>, your claim can start from the day you asked.</p>
      ${box('<p><strong>Terminally ill?</strong> If a doctor or nurse has said you may have 12 months or less to live, ask them for an <strong>SR1 form</strong>. Your claim is dealt with quickly under the special rules and you get the higher rate straight away.</p>', 'care')}
    `),
    page('How decisions are made', 'What the DWP looks at', `
      <p>The form asks about the help you need with <strong>personal care</strong> and with <strong>supervision</strong>, during the <strong>day</strong> and at <strong>night</strong>.</p>
      ${table(['Word', 'What it means'], [['Personal care', 'Help with things to do with your body, such as washing, dressing, the toilet, eating, medicines, moving around indoors and communicating.'], ['Supervision', 'Needing someone nearby to keep you safe, for example because you might fall, have a seizure, become confused or put yourself in danger.'], ['Day and night', 'Night usually means after the household has gone to bed. Say how often you need help at night and how long it takes.']])}
      <h3>How to write your answers</h3>
      ${ul(['<strong>Describe a typical week</strong>, including your bad days and bad nights, and say how often they happen.', '<strong>Think about safety.</strong> Could you fall? Do you forget things, like leaving the cooker on?', '<strong>Say how long things take</strong>, and whether they cause pain, breathlessness or tiredness.', '<strong>Give examples</strong>, such as a fall or a time you could not get out of the bath.', '<strong>Do not play things down.</strong> Many older people say they "manage", when really they struggle or go without.', 'Add <strong>extra pages</strong> if you need to, with your name and National Insurance number on each.'])}
      ${example('Example of a helpful answer', 'I need help to get out of the bath every time, so I only bathe when my daughter visits on Sundays. Other days I wash at the sink, holding on with one hand. My knees and hips are stiff in the morning and it takes me 20 minutes to dress, sitting on the bed. I have fallen twice this year getting up from the toilet.')}
    `),
    ...AREAS.map(([t, w], i) => (i % 2 === 0 ? `<section class="page"><p class="eyebrow">Help during the day and night</p><h2>Things to write about</h2>` : '') + `
      <h3>${t}</h3>${ul(w)}${lined('My notes', 72)}` + (i % 2 === 1 ? '</section>' : '')),
    page('Supervision and night time', 'Keeping you safe', `
      <h3>Supervision during the day</h3>
      ${ul(['Falls, near falls or dizziness, and what happened.', 'Confusion, memory problems or getting lost in your own home.', 'Seizures, blackouts or low blood sugar.', 'Risks such as leaving the gas on, letting strangers in or taking too many tablets.', 'Feeling very anxious or low, or being at risk of harming yourself.'])}
      ${lined('My notes', 32)}
      <h3>Help and supervision at night</h3>
      ${ul(['How many times you wake and need help, for example to use the toilet, change pads, turn over or take medicines.', 'How long each time takes.', 'Whether someone needs to be awake or nearby to keep you safe.'])}
      ${lined('My notes', 32)}
      ${box('<p><strong>Someone who knows you.</strong> The form has space for a statement from someone who knows you, such as a family member, carer, friend or health professional. Ask someone who sees what you struggle with.</p>')}
    `),
    `<section class="page"><p class="eyebrow">Print and fill in</p><h2>Day and night diary</h2>
      <p class="small">Fill this in for a week before you do your form. It helps you remember, and you can send a copy as evidence.</p>
      ${blank(['Day and date', 'Help I needed in the day', 'Help I needed at night', 'Falls, accidents or near misses'], 7, 'fill xtall')}</section>`,
    page('Checklist', 'Before you send the form', `
      ${check(['I have answered every question, even if only to say it does not apply.', 'I have described my bad days and bad nights, and how often they happen.', 'I have said how long things take and how I feel afterwards.', 'I have included copies of evidence, such as letters from my GP or consultant, a list of my medicines or a care plan.', 'I have put my name and National Insurance number on every extra sheet and piece of evidence.', 'I have signed and dated the form.', 'I have kept a copy or photo of every page.', 'I have used the envelope provided and asked for free proof of postage.'])}
      <h3>What happens next</h3>
      ${ol(['The DWP may contact your GP or ask for more information.', 'You get a decision letter. Most decisions take a few weeks.', 'If you are awarded it, it is paid every 4 weeks. It can also mean more Pension Credit, Housing Benefit or Council Tax Reduction, and Carer\'s Allowance for someone who cares for you.', 'If you disagree, you have <strong>one month</strong> to ask for a <strong>mandatory reconsideration</strong>. Our free challenge letter templates can help.'])}
    `),
  ].join(''),
};
