import { build } from 'esbuild';
import { page, box, lined, check, ol, table, ul, cols } from '../lib/template.mjs';
const bundled = await build({ entryPoints: [new URL('../../../src/lib/checker/pip.ts', import.meta.url).pathname], bundle: true, format: 'esm', write: false, platform: 'node' });
const { pipChecker } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
const ACTS = pipChecker.steps.filter((s) => /^a\d+$/.test(s.id)).map((s) => s.title);

export default {
  slug: 'pip-assessment-pack',
  title: 'PIP assessment preparation pack',
  short: 'PIP assessment pack',
  description: 'A printable pack to prepare for a PIP assessment: what to bring, a one page summary of the 12 activities, tips for the day and notes for a companion.',
  lead: 'Everything you need to prepare for a <strong>PIP assessment</strong>: what to do before, what to bring, a <strong>one page summary</strong> of how the 12 activities affect you, tips for the day and a notes sheet for anyone who comes with you.',
  badges: ['Before, during and after', 'What to bring checklist', '12 activity summary', 'Companion notes'],
  sources: [['GOV.UK, PIP: after you have applied', 'https://www.gov.uk/pip/after-youve-applied'], ['GOV.UK, PIP assessment guide', 'https://www.gov.uk/government/publications/personal-independence-payment-assessment-guide-for-assessment-providers']],
  body: [
    page('Before the assessment', 'Getting ready', `
      ${ol(['<strong>Read your copy of the PIP form</strong> again, so the details are fresh in your mind.', '<strong>Fill in the summary sheet</strong> in this pack, activity by activity, with your bad days and what happens afterwards.', '<strong>Ask for the assessment to be recorded</strong>, if you want that. Ask as soon as you get the letter.', '<strong>Ask for reasonable adjustments</strong>, such as a home visit, extra breaks, an interpreter, a phone or video assessment instead of face to face, or the other way round.', '<strong>Arrange for someone to come with you</strong>, if you can. They can take notes and add information.', '<strong>Plan your journey</strong> for a face to face assessment. You can claim back travel costs. If getting there would be very hard, ask for a home visit and explain why.'])}
      ${box('<p><strong>Can not make the date?</strong> Contact the assessment provider straight away, using the details on your letter. Missing an assessment without a good reason can mean your claim is refused.</p>', 'care')}
      <h3>What to bring</h3>
      ${check(['The letter with your appointment details', 'Photo ID, or two documents with your name and address', 'Your copy of the PIP form', 'This pack, with your summary sheet filled in', 'A list of your medicines and doses', 'Any aids you use, such as a stick, splints, glasses or hearing aids', 'Any new evidence you have not sent yet', 'Water, snacks or medicines you might need'])}
    `),
    `<section class="page"><p class="eyebrow">Summary sheet</p><h2>How the 12 activities affect me</h2>
      <p class="small">You can use notes during your assessment. For each activity, write what is hard, any aids you use, help you need, and how often you have bad days.</p>
      ${table(['Activity', 'What is hard, aids and help I need', 'How often'], ACTS.map((a, i) => [`<strong>${i + 1}. ${a}</strong>`, '', '']), 'fill')}</section>`,
    page('On the day', 'During the assessment', `
      ${cols(`<h3>Things to remember</h3>${ul(['<strong>Describe your worst days</strong> as well as your typical days, and say how often they happen.', 'Explain <strong>what happens afterwards</strong>, such as pain, exhaustion or needing to rest.', 'You can only do something if you can do it <strong>safely</strong>, <strong>well enough</strong>, <strong>as often as you need to</strong> and in a <strong>reasonable time</strong>. Say if you cannot.', '<strong>Do not play things down.</strong> Saying "I manage" when you struggle can count against you.', 'If you do not understand a question, ask for it to be explained or repeated.', 'You can ask for a <strong>break</strong> at any time.'])}`,
      `<h3>The assessor notices small things</h3>${ul(['How you travelled there, and whether you came alone.', 'How you sit, stand and move, and whether you seem comfortable.', 'Whether you can follow the conversation and remember things.', 'Anything you say about your day, hobbies or routine.'])}${box('<p>If you push yourself on the day, say so. For example, "I took extra painkillers to get here, and I will need to rest for the rest of the day."</p>', 'good')}`)}
      <h3>After the assessment</h3>
      ${ol(['Write down anything you forgot to say, and send it to the DWP straight away.', 'When you get your decision, check the points for each activity against your summary sheet.', 'Ask for a copy of the <strong>assessment report</strong> if it does not match what you said.', 'If you disagree, you have <strong>one month</strong> to ask for a mandatory reconsideration. Our free challenge letter templates can help.'])}
    `),
    page('For the person coming with you', 'Companion notes', `
      <p class="small">If you come with someone to their assessment, you can take notes, help them remember, and add things they forget. Write down what is said, so it can be checked against the report.</p>
      ${table(['Item', 'Notes'], [['Date, time and type of assessment', ''], ['Assessor\'s name and job (for example nurse or physiotherapist)', ''], ['How long it lasted', ''], ['Any physical tests, and how the person felt afterwards', '']], 'fill')}
      ${lined('What was asked, and what was said', 80)}
      ${lined('Things the person forgot to say', 40)}
    `),
  ].join(''),
};
