import { page, box, lined, check, ol, table, blank, letter, ul } from '../lib/template.mjs';
const g = '<span class="gap"></span>';
const head = ['Your name: ' + g, 'Address: ' + g, 'National Insurance number: ' + g, 'Date: ' + g];

export default {
  slug: 'challenge-decision-letters',
  title: 'Challenge a benefit decision: letter templates',
  short: 'Challenge a decision',
  description: 'Fill in the blanks letters to ask for a mandatory reconsideration, ask for your assessment report or ask for more time, for PIP and other benefits.',
  lead: 'Fill in the blanks letters to <strong>challenge a benefit decision</strong>, ask for your <strong>assessment report</strong> or ask for <strong>more time</strong>, with a planner to work out why the decision is wrong. For PIP, Attendance Allowance, DLA, ESA and Universal Credit.',
  badges: ['5 letter templates', 'Mandatory reconsideration', 'Reasons planner', 'Time limits explained'],
  sources: [['GOV.UK, Challenge a benefit decision (mandatory reconsideration)', 'https://www.gov.uk/mandatory-reconsideration'], ['GOV.UK, Appeal a benefit decision', 'https://www.gov.uk/appeal-benefit-decision']],
  body: [
    page('Start here', 'How to challenge a decision', `
      <p>If you think a benefit decision is wrong, you can ask the DWP to look at it again. This is called a <strong>mandatory reconsideration</strong>. You must do this before you can appeal to an independent tribunal. Many decisions are changed.</p>
      ${ol(['<strong>Ask for a mandatory reconsideration</strong> within <strong>one month</strong> of the date on your decision letter. You can phone, write a letter, or use form CRMR1 from GOV.UK. Writing means you have a record.', '<strong>Ask for your assessment report</strong>, if you had one, so you can see what the assessor wrote.', '<strong>Explain why the decision is wrong</strong>, activity by activity, and send any new evidence.', '<strong>Get a mandatory reconsideration notice.</strong> If the decision does not change, you can <strong>appeal</strong> to a tribunal within <strong>one month</strong> of this notice, online or on form SSCS1.'])}
      ${box('<p><strong>Missed the deadline?</strong> You can still ask up to <strong>13 months</strong> after the decision, but you must explain why you were late, for example because you were ill or in hospital. Use letter 2.</p>', 'care')}
      ${box('<p><strong>Can my award go down?</strong> When a decision is looked at again, the whole award can be reviewed, so it could go up, stay the same or go down. This is rare, but get free advice first if you already get an award you are happy with in part.</p>')}
      <h3>Tips</h3>
      ${ul(['Send letters by post with free <strong>proof of postage</strong>, or keep a note of the date, time and name if you phone.', 'Put your <strong>name</strong> and <strong>National Insurance number</strong> on every page.', 'Keep copies of everything you send.', 'Free advisers, such as Citizens Advice, can help at every step.'])}
    `),
    page('Letter 1', 'Asking for a mandatory reconsideration', `
      <p class="small">Send this to the address on your decision letter. Fill in the gaps and cross out what does not apply.</p>
      ${letter('Template', [...head, 'Dear Sir or Madam,', '<strong>Request for mandatory reconsideration</strong>', 'I am writing to ask for a mandatory reconsideration of the decision about my ' + g + ' (name of benefit), dated ' + g + '.', 'I believe the decision is wrong because ' + g + g + g + '.', 'I believe I should have been awarded ' + g + ' (for PIP, the points or descriptors you think apply). My reasons for each are set out on the attached sheet.', 'I enclose the following evidence: ' + g + g + '.', 'Please also send me a copy of the assessment report and any other evidence used to make the decision.', 'Yours faithfully,', 'Signature: ' + g])}
    `),
    page('Letters 2 and 3', 'Late requests and asking for the report', `
      ${letter('Letter 2: a late request (more than one month after the decision)', [...head.slice(0, 3), 'I am asking for a mandatory reconsideration of the decision about my ' + g + ', dated ' + g + '.', 'I am sorry this request is late. I could not ask sooner because ' + g + g + ' (for example illness, a hospital stay, or not receiving the letter).', 'Please accept this late request. My reasons for disagreeing with the decision are ' + g + g + '.', 'Yours faithfully, ' + g])}
      ${letter('Letter 3: asking for your assessment report', [...head.slice(0, 3), 'Please send me a copy of the report from my assessment on ' + g + ' (date), and any other evidence used to make the decision about my ' + g + ' dated ' + g + '.', 'For PIP, this report is sometimes called the PA4.', 'Please send it in ' + g + ' (format, for example large print or by email).', 'Yours faithfully, ' + g])}
    `),
    page('Letters 4 and 5', 'More time and new evidence', `
      ${letter('Letter 4: asking for more time to return a form', [...head.slice(0, 3), 'I have been sent a ' + g + ' form (for example PIP2, AA1, UC50 or a review form), which is due back on ' + g + '.', 'I am asking for more time to return it because ' + g + g + '.', 'I can return it by ' + g + '.', 'Yours faithfully, ' + g])}
      ${letter('Letter 5: sending new evidence after you have asked for a reconsideration', [...head.slice(0, 3), 'On ' + g + ' I asked for a mandatory reconsideration of the decision about my ' + g + '.', 'Please add the enclosed evidence to my request: ' + g + g + '.', 'This shows ' + g + g + '.', 'Yours faithfully, ' + g])}
    `),
    page('Planner', 'Why the decision is wrong', `
      <p class="small">For PIP, compare the points on your decision letter with the points you think apply, for each activity. Our free PIP self-check and weekly symptom log can help. For other benefits, use one row for each part of the decision you disagree with.</p>
      ${blank(['Activity or part of the decision', 'What the DWP decided', 'What I think is right', 'Why, with an example', 'Evidence'], 10, 'fill')}
    `),
    page('Keep track', 'My challenge record', `
      ${table(['Step', 'Date', 'Notes'], [['Decision letter dated', '', ''], ['One month deadline', '', ''], ['Asked for mandatory reconsideration', '', ''], ['Asked for assessment report', '', ''], ['Sent new evidence', '', ''], ['Mandatory reconsideration notice received', '', ''], ['Appeal deadline (one month)', '', ''], ['Appeal sent', '', ''], ['Hearing date', '', '']], 'fill short')}
      ${lined('Notes, names of people I spoke to and reference numbers', 70)}
    `),
  ].join(''),
};
