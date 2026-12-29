import { page, box, lined, check, ol, table, ul, cols } from '../lib/template.mjs';
const PHYS = ['Moving around (mobilising)', 'Standing and sitting', 'Reaching', 'Picking up and moving things', 'Using your hands (manual dexterity)', 'Making yourself understood', 'Understanding communication', 'Getting around safely (navigation)', 'Staying in control of your bladder and bowels', 'Staying conscious (fits, blackouts)'];
const MENT = ['Learning tasks', 'Awareness of everyday hazards', 'Starting and finishing personal actions', 'Coping with change', 'Going out', 'Coping with social contact', 'Behaving appropriately with other people'];

export default {
  slug: 'uc50-questionnaire-guide',
  title: 'How to fill in the UC50 or ESA50 form',
  short: 'UC50 and ESA50 guide',
  description: 'A plain English guide to the Work Capability Assessment questionnaire (UC50 for Universal Credit, ESA50 for ESA) in England and Wales.',
  lead: 'A plain English guide to the <strong>capability for work questionnaire</strong>: the <strong>UC50</strong> for Universal Credit and the <strong>ESA50</strong> for New Style ESA. What the Work Capability Assessment looks at, what to write and how to prepare.',
  badges: ['Work Capability Assessment explained', 'All the activity areas', 'Tips and notes pages', 'Evidence checklist'],
  sources: [['GOV.UK, Health conditions, disability and Universal Credit', 'https://www.gov.uk/health-conditions-disability-universal-credit'], ['GOV.UK, Work Capability Assessment handbook', 'https://www.gov.uk/government/publications/work-capability-assessment-handbook-for-healthcare-professionals']],
  body: [
    page('Start here', 'The Work Capability Assessment', `
      <p>The <strong>Work Capability Assessment (WCA)</strong> is how the DWP decides whether your health limits your ability to work. It is used for the <strong>health element of Universal Credit</strong> and for <strong>New Style ESA</strong>.</p>
      ${ol(['<strong>Fit notes.</strong> If you have been ill for more than 7 days, get a fit note and send or upload it. Keep sending new ones until you are assessed.', '<strong>The questionnaire.</strong> The DWP sends you a <strong>UC50</strong> (Universal Credit) or <strong>ESA50</strong> (ESA). You usually have <strong>4 weeks</strong> to send it back. Ask before the deadline if you need more time.', '<strong>The assessment.</strong> Most people then have an assessment with a health professional, face to face, by phone or by video.', '<strong>The decision.</strong>'])}
      ${table(['Outcome', 'Universal Credit', 'ESA'], [['Fit for work', 'No health element, and you may have to look for work', 'ESA stops'], ['Limited capability for work (LCW)', 'Less work search, and a work allowance', 'Work-related activity group'], ['Limited capability for work and work-related activity (LCWRA)', 'The health element and no work search', 'Support group']])}
      ${box('<p><strong>Terminally ill, or having some cancer treatments?</strong> You may be treated as having LCWRA without a full assessment. Tell the DWP straight away.</p>', 'care')}
      ${box('<p>The government plans to abolish the WCA. This needs new laws and is not expected before 2028. Until then, the WCA is still used. Read the latest on juniperhealth.info.</p>')}
    `),
    page('What is assessed', 'The activity areas', `
      <p>The form asks about different areas of daily life. You get points if you have difficulty with an activity. <strong>15 points</strong> or more usually means limited capability for work. There is a separate, stricter list for LCWRA.</p>
      ${cols(`<h3>Physical areas</h3>${ul(PHYS)}`, `<h3>Mental, cognitive and intellectual areas</h3>${ul(MENT)}`)}
      ${box('<p><strong>Substantial risk.</strong> You can also qualify if working, or work-related activity, would be a <strong>substantial risk</strong> to your health or to someone else, even if you do not score enough points. If this applies, explain why, for example a risk of relapse, self-harm or a serious health problem getting worse.</p>', 'good')}
      <h3>How to write your answers</h3>
      ${ul(['Think about whether you can do each activity <strong>reliably</strong>: safely, well enough, as often as you need to and in a reasonable time.', 'Describe your <strong>bad days</strong> and how often they happen.', 'Say what happens if you <strong>try</strong>: pain, tiredness, risk of falling, panic, or needing to rest afterwards.', 'Use the boxes to explain. Do not just tick boxes.', 'Add extra pages if you need to, with your name and National Insurance number on each.'])}
    `),
    `<section class="page"><p class="eyebrow">Physical areas</p><h2>My notes</h2>${PHYS.map((a) => lined(a, 22)).join('')}</section>`,
    `<section class="page"><p class="eyebrow">Mental, cognitive and intellectual areas</p><h2>My notes</h2>${MENT.map((a) => lined(a, 31)).join('')}</section>`,
    page('Checklist', 'Before you send the form', `
      ${check(['I have answered every question, and explained in the boxes.', 'I have described my bad days and how often they happen.', 'I have explained any substantial risk to my health, or to others.', 'I have included evidence, such as letters from my GP, consultant or mental health team, a care plan, or a symptom diary.', 'I have put my name and National Insurance number on every extra sheet.', 'I have signed and dated the form, and kept a copy.', 'I have sent it before the deadline, with proof of postage.'])}
      <h3>If you disagree with the decision</h3>
      ${ol(['Ask for a <strong>mandatory reconsideration</strong> within <strong>one month</strong> of the decision letter.', 'If the DWP does not change its mind, you can <strong>appeal</strong> to a tribunal.'])}
      <p class="small">Our free challenge letter templates can help. If you appeal an ESA decision, you may be able to get ESA paid at the assessment rate until the appeal is decided. Ask an adviser.</p>
    `),
  ].join(''),
};
