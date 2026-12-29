import { page, wide, box, table, ul, cols } from '../lib/template.mjs';
const MONTHS = [['April 2027', ''], ['May 2027', 'Bank holidays: Monday 3 and Monday 31 May'], ['June 2027', ''], ['July 2027', ''], ['August 2027', 'Bank holiday: Monday 30 August'], ['September 2027', ''], ['October 2027', ''], ['November 2027', ''], ['December 2027', 'Bank holidays: Monday 27 and Tuesday 28 December'], ['January 2028', 'Bank holiday: Monday 3 January'], ['February 2028', ''], ['March 2028', '']];

export default {
  slug: 'benefits-year-planner-2027',
  title: 'Benefits year planner 2027 to 2028',
  short: 'Benefits year planner 2027 to 2028',
  description: 'A printable planner for April 2027 to March 2028 with the proposed benefit rates, bank holidays and space to track payments, reviews and renewals.',
  lead: 'Keep track of your benefits from <strong>April 2027 to March 2028</strong>: the proposed <strong>new rates</strong>, <strong>bank holidays</strong> that can move your payday, and space for your <strong>payments</strong>, <strong>reviews</strong> and <strong>renewals</strong>.',
  badges: ['New rates from April 2027', 'Bank holidays', 'Month by month', 'Reviews and renewals'],
  eyebrow: 'Free printable planner',
  sources: [['GOV.UK, Proposed benefit and pension rates 2027 to 2028', 'https://www.gov.uk/government/publications/benefit-and-pension-rates-2027-to-2028'], ['GOV.UK, Bank holidays', 'https://www.gov.uk/bank-holidays']],
  css: `table.month td { height: 25mm; } table.month td:first-child { width: 40mm; }`,
  body: [
    page('New rates', 'Benefit rates from April 2027', `
      <p class="small">These are the government's proposed weekly rates, unless it says monthly. They still need to be approved by Parliament, but rarely change.</p>
      ${cols(table(['Benefit', 'Weekly'], [['PIP daily living, enhanced', '£118.60'], ['PIP daily living, standard', '£79.40'], ['PIP mobility, enhanced', '£82.80'], ['PIP mobility, standard', '£31.35'], ['Attendance Allowance, higher', '£118.60'], ['Attendance Allowance, lower', '£79.40'], ['DLA care: highest, middle, lowest', '£118.60, £79.40, £31.35'], ['DLA mobility: higher, lower', '£82.80, £31.35'], ['Carer\'s Allowance', '£89.50'], ['Carer\'s Allowance earnings limit', '£212.00']], 'rates'),
        table(['Universal Credit', 'Monthly'], [['Standard allowance, single, under 25', '£353.87'], ['Standard allowance, single, 25 or over', '£443.21'], ['Standard allowance, couple, one or both 25 or over', '£695.71'], ['Health element (LCWRA), claims from April 2026', '£217.26'], ['Health element (LCWRA), earlier claims, severe conditions or terminal illness', '£441.41'], ['Carer element', '£216.67'], ['Disabled child, lower and higher', '£170.56, £532.72']], 'rates'))}
      ${cols(table(['Other', 'Weekly'], [['New State Pension (full)', '£250.70'], ['Basic State Pension (full)', '£192.10'], ['ESA support component', '£52.10'], ['ESA work-related activity component', '£39.30']], 'rates'), box('<p><strong>Paydays and bank holidays.</strong> If your payment is due on a bank holiday, you are usually paid on the working day before. Check your bank statement.</p><p>The <strong>benefit cap</strong> is not changing, and many disabled people and carers are exempt.</p>'))}
    `),
    page('My benefits', 'What I get', `
      ${table(['Benefit', 'Amount', 'How often', 'Payday', 'Award ends or review due', 'Reference number'], Array.from({ length: 8 }, () => ['', '', '', '', '', '']), 'fill')}
      <h3>Other things to renew</h3>
      ${table(['Item', 'Renewal date', 'Done'], [['Blue Badge (usually every 3 years)', '', ''], ['Disabled Persons Railcard', '', ''], ['Bus pass', '', ''], ['Prescription prepayment certificate (England)', '', ''], ['Medical exemption certificate (England)', '', ''], ['Council tax discounts', '', ''], ['Warm Home Discount (check you are eligible)', '', ''], ['Priority Services Register details', '', '']], 'fill short')}
    `),
    wide('April to September', 'Month by month', `${table(['Month', 'Payments due', 'Appointments, forms and reviews', 'Notes'], MONTHS.slice(0, 6).map(([mth, bh]) => [`<strong>${mth}</strong>${bh ? `<br><span class="small">${bh}</span>` : ''}${mth.startsWith('April') ? '<br><span class="small">New rates start</span>' : ''}`, '', '', '']), 'fill month')}`),
    wide('October to March', 'Month by month', `${table(['Month', 'Payments due', 'Appointments, forms and reviews', 'Notes'], MONTHS.slice(6).map(([mth, bh]) => [`<strong>${mth}</strong>${bh ? `<br><span class="small">${bh}</span>` : ''}${mth.startsWith('November') ? '<br><span class="small">Cold Weather Payments season (1 Nov to 31 Mar)</span>' : ''}`, '', '', '']), 'fill month')}`),
    page('Reminders', 'Things to remember this year', `
      ${ul(['<strong>Report changes</strong> straight away, such as changes to your needs, a hospital stay, moving house or going abroad. Our guide to reporting a change of circumstances for PIP explains more.', '<strong>Keep your post.</strong> Reply to review forms on time, and ask for more time before the deadline if you need it.', '<strong>Check your award letters</strong> when new rates start in April.', '<strong>Winter help</strong>: Cold Weather Payments, the Warm Home Discount and the Winter Fuel Payment. Our winter money saving checklist can help.', '<strong>Check what else you could get.</strong> Use a free benefits calculator, such as Turn2us, once a year.'])}
    `),
  ].join(''),
};
