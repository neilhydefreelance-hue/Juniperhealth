import { readFileSync } from 'node:fs';
import { page, box, lined, check, ol, table, blank, example, cols, ul } from '../lib/template.mjs';
const r = JSON.parse(readFileSync(new URL('../../../src/data/rates.json', import.meta.url), 'utf8'));
const m = (n) => `£${n.toFixed(2)}`;

const AREAS = [
  ['Getting up, going to bed and moving around indoors', ['Help getting in and out of bed, up and down stairs or in and out of the bath.', 'Lifting or carrying a child who is older than you would normally carry.']],
  ['Toilet needs', ['Nappies or pads at an age when other children are dry, accidents, and changing clothes and bedding.', 'Help wiping, prompting to go, or stoma or catheter care.']],
  ['Washing, bathing and dressing', ['Help that other children of the same age would not need.', 'Sensory problems, such as distress at water, brushing hair or certain clothes.', 'How long it takes, and whether it causes meltdowns or upset.']],
  ['Eating and drinking', ['Feeding, cutting up food, choking, tube feeding or special diets.', 'Very restricted eating, needing encouragement or being watched while eating.']],
  ['Medicines, therapy and treatment', ['Giving medicines, injections, inhalers, physiotherapy, exercises or monitoring blood sugar.', 'Appointments, and how much time they take each week.']],
  ['Communicating', ['Speech, understanding instructions, using signs, pictures or a device.', 'Needing an adult to explain things or speak for them.']],
];

export default {
  slug: 'child-dla-form-guide',
  title: "How to fill in your child's DLA form",
  short: 'Child DLA form guide',
  description: 'A plain English guide for parents to the Disability Living Allowance for children claim form in England and Wales.',
  lead: "A plain English guide for parents and carers to the <strong>Disability Living Allowance (DLA) for children</strong> form. How to compare your child with other children the same age, what to write about, example answers, a diary and a checklist.",
  badges: ['Care and mobility explained', 'Compare with other children', 'Example answers', 'Diary and checklist'],
  sources: [['GOV.UK, Disability Living Allowance for children', 'https://www.gov.uk/disability-living-allowance-children'], ['GOV.UK, Benefit and pension rates 2026 to 2027', 'https://www.gov.uk/government/publications/benefit-and-pension-rates-2026-to-2027']],
  help: `<table><tbody><tr><td><strong>DLA helpline</strong></td><td>0800 121 4600<br>Textphone 0800 121 4523<br>Relay UK: 18001 then 0800 121 4600</td></tr><tr><td><strong>Contact</strong> (for families with disabled children)</td><td>0808 808 3555</td></tr><tr><td><strong>Your local parent carer forum</strong></td><td>Ask your council or SENDIASS</td></tr></tbody></table>`,
  body: [
    page('Before you start', 'What DLA for children is', `
      <p><strong>DLA for children</strong> is extra money to help with the costs of caring for a child under 16 with a disability or long-term health condition. Your income and savings do not matter.</p>
      <p>Your child may be able to get it if they need <strong>much more care, supervision or help getting around</strong> than other children of the same age, and have needed this for at least <strong>3 months</strong>, likely to last at least <strong>6 more months</strong> (unless terminally ill).</p>
      ${cols(`<h3>The care part (${r.taxYear})</h3>${table(['Rate', 'Weekly'], [['Lowest: help for some of the day', m(r.dla.careLowest)], ['Middle: frequent help or supervision in the day, or at night', m(r.dla.careMiddle)], ['Highest: day and night, or terminally ill', m(r.dla.careHighest)]], 'rates')}`,
      `<h3>The mobility part</h3>${table(['Rate', 'Weekly'], [['Lower (from age 5): needs someone with them outdoors', m(r.dla.mobilityLower)], ['Higher (from age 3): cannot walk, or has severe needs', m(r.dla.mobilityHigher)]], 'rates')}`)}
      ${box('<p><strong>The key question is: compared with other children the same age, what extra help does my child need?</strong> Every child needs some help. Describe what is different, and how much more time, effort and watching it takes.</p>', 'good')}
      <p>Download the form (called the <strong>DLA1 Child</strong>) from GOV.UK, or ask for one on 0800 121 4600. A form you ask for by phone is date stamped. Send it back within <strong>6 weeks</strong> so your claim can start from the day you asked.</p>
    `),
    page('How to write it', 'Tips for the form', `
      ${ul(['<strong>Take your time.</strong> The form is long. Do it over a few days.', '<strong>Keep a diary</strong> for a week or two of everything you do for your child, day and night. There is one to print in this guide.', '<strong>Describe bad days and nights</strong>, not only good ones, and say how often they happen.', '<strong>Explain the risks</strong>, such as running into roads, no sense of danger, seizures, choking or self-harm.', '<strong>Say how long things take</strong> and how often they happen, for example "every night, 3 or 4 times".', '<strong>Include behaviour</strong>: meltdowns, aggression, anxiety, or needing to be watched all the time.', '<strong>Keep a copy</strong> of everything.'])}
      ${example('Example of a helpful answer', 'Sam is 7 and autistic. He has no sense of danger and will run into the road, so he must hold my hand or be in his buggy outside. Other children his age can walk next to an adult. He wakes 2 or 3 times every night and I sit with him for 30 to 60 minutes until he settles. He will only eat 4 foods and I have to supervise every meal because he stuffs food and has choked twice this year.')}
      <h3>Useful evidence</h3>
      ${ul(['letters or reports from your child\'s GP, consultant, therapist or CAMHS', 'an Education, Health and Care Plan (EHCP), Individual Development Plan (IDP) in Wales, or SEN support plan', 'a letter from your child\'s teacher or SENCo', 'your diary'])}
    `),
    ...AREAS.map(([t, w], i) => (i % 2 === 0 ? `<section class="page"><p class="eyebrow">Care needs</p><h2>Things to write about</h2>` : '') + `<h3>${t}</h3>${ul(w)}${lined('My notes', 72)}` + (i % 2 === 1 ? '</section>' : '')),
    page('Supervision, nights and getting around', 'Keeping your child safe', `
      <h3>Supervision during the day</h3>
      ${ul(['Needing to watch your child all the time because of seizures, no sense of danger, wandering off, self-harm or behaviour.', 'How this is different from other children the same age.'])}
      ${lined('My notes', 26)}
      <h3>At night</h3>
      ${ul(['How often your child wakes, what you do and how long it takes.', 'Needing to check on them, give medicines, change them or stay with them.'])}
      ${lined('My notes', 26)}
      <h3>Walking and getting around outdoors</h3>
      ${ul(['How far your child can walk, and whether they need to be carried or use a wheelchair or buggy.', 'Whether they need someone with them outdoors more than other children, for example because of running off, anxiety, sight loss or behaviour.'])}
      ${lined('My notes', 26)}
    `),
    `<section class="page"><p class="eyebrow">Print and fill in</p><h2>Care diary</h2>
      <p class="small">Fill this in for a week or two. Write what you did that other parents of a child the same age would not need to do.</p>
      ${blank(['Day and date', 'Help in the day', 'Help at night', 'Safety, behaviour or incidents'], 7, 'fill xtall')}</section>`,
    page('Checklist', 'Before you send the form', `
      ${check(['I have compared my child with other children the same age.', 'I have described bad days and nights and how often they happen.', 'I have explained risks and supervision.', 'I have included copies of evidence and our diary.', 'I have put my child\'s name and date of birth on every extra sheet.', 'I have signed and dated the form.', 'I have kept a copy of every page.', 'I have asked the Post Office for free proof of postage.'])}
      <h3>What happens next</h3>
      ${ol(['The DWP may contact your child\'s doctor or school.', 'You get a decision letter. If DLA is awarded, it can lead to Carer\'s Allowance for you (with the middle or highest care rate), extra Universal Credit, a Blue Badge and the Motability Scheme (with the higher mobility rate), and grants such as the Family Fund.', 'If you disagree, ask for a <strong>mandatory reconsideration</strong> within <strong>one month</strong>.', 'At 16, your child will usually be asked to claim PIP instead.'])}
    `),
  ].join(''),
};
