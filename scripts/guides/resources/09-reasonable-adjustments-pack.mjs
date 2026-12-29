import { page, box, lined, table, letter, ul, cols, fields, check } from '../lib/template.mjs';
const g = '<span class="gap"></span>';

export default {
  slug: 'reasonable-adjustments-pack',
  title: 'Asking for reasonable adjustments at work',
  short: 'Reasonable adjustments pack',
  description: 'A printable pack to ask an employer for reasonable adjustments: your rights, a template letter, a workplace adjustments passport and meeting notes.',
  lead: 'Everything you need to ask your employer for <strong>reasonable adjustments</strong>: your rights in plain English, a <strong>template letter</strong>, a <strong>workplace adjustments passport</strong> to agree and keep, and notes for meetings.',
  badges: ['Your rights explained', 'Template request letter', 'Adjustments passport', 'Access to Work'],
  sources: [['GOV.UK, Definition of disability under the Equality Act 2010', 'https://www.gov.uk/definition-of-disability-under-equality-act-2010'], ['GOV.UK, Reasonable adjustments for workers with disabilities or health conditions', 'https://www.gov.uk/reasonable-adjustments-for-disabled-workers'], ['GOV.UK, Access to Work', 'https://www.gov.uk/access-to-work'], ['Acas, Reasonable adjustments at work', 'https://www.acas.org.uk/reasonable-adjustments']],
  help: '<table><tbody><tr><td><strong>Acas</strong> (free advice on rights at work)</td><td>0300 123 1100</td></tr><tr><td><strong>Access to Work</strong></td><td>Apply online at GOV.UK</td></tr></tbody></table>',
  body: [
    page('Your rights', 'What reasonable adjustments are', `
      <p>Under the <strong>Equality Act 2010</strong>, employers must make <strong>reasonable adjustments</strong> so disabled people are not at a disadvantage at work. This applies when you apply for a job, at interview and while you work.</p>
      <p>You count as disabled if your condition has a <strong>substantial</strong> (more than minor) and <strong>long-term</strong> (12 months or more) effect on your normal daily activities, judged as if you were not having treatment. Some conditions, such as cancer, HIV and multiple sclerosis, count from diagnosis.</p>
      ${cols(`<h3>Examples of adjustments</h3>${ul(['changes to hours, a later start or more breaks', 'working from home some or all of the time', 'equipment, such as a chair, screen reader or headset', 'a quieter workspace, or a parking space near the door', 'changes to duties, or swapping tasks with colleagues', 'time off for appointments or treatment', 'a phased return after sickness'])}`,
      `<h3>Good to know</h3>${ul(['You do not need a diagnosis to ask, but your employer needs to know you need help.', 'What is "reasonable" depends on cost, how practical it is and how much it helps.', 'Your employer cannot charge you for adjustments.', '<strong>Access to Work</strong> can pay for support your employer would not usually be expected to, such as a support worker or taxis to work.', 'If your employer refuses, ask why in writing. Acas can give free advice.'])}`)}
      ${box('<p>Many people find it easier to ask in writing first, then meet to talk it through. Ask for a copy of what is agreed.</p>', 'good')}
    `),
    page('Template', 'Letter or email asking for adjustments', `
      ${letter('Template', ['To: ' + g + ' (your manager or HR)', 'Date: ' + g, 'Dear ' + g + ',', '<strong>Request for reasonable adjustments</strong>', 'I have ' + g + ' (your condition, as much as you want to share). It affects me at work because ' + g + g + '.', 'I would like to ask for the following reasonable adjustments:', '1. ' + g + g, '2. ' + g + g, '3. ' + g + g, 'I think these would help me to ' + g + g + '.', 'I am happy to meet to talk about this, and to agree a workplace adjustments passport so the adjustments are written down. I may also apply to Access to Work for extra support.', 'Please let me know your response by ' + g + '.', 'Thank you,', g])}
    `),
    page('Workplace adjustments passport', 'Our agreed adjustments', `
      <p class="small">Fill this in with your manager and keep a copy each. It means you do not have to explain again if your manager or job changes.</p>
      ${fields(['Name', 'Job title', 'Manager', 'Date agreed'])}
      ${lined('How my condition can affect me at work', 26)}
      ${table(['Adjustment agreed', 'Who arranges it', 'By when', 'Review date'], Array.from({ length: 6 }, () => ['', '', '', '']), 'fill')}
      ${lined('What I would like my manager to do if I become unwell at work', 22)}
      ${lined('How and when we will keep in touch if I am off sick', 18)}
    `),
    page('Meeting notes', 'Notes from our meeting', `
      ${fields(['Date', 'Who was there'])}
      ${lined('What I asked for', 28)}
      ${lined('What my employer said', 28)}
      ${lined('What was agreed, and by when', 28)}
      ${lined('If anything was refused, the reason given', 22)}
      ${check(['I have asked for a written copy of what was agreed.', 'I have put a review date in my diary.'])}
    `),
  ].join(''),
};
