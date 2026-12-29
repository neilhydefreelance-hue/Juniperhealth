import { page, box, lined, table, fields, ul } from '../lib/template.mjs';
const card = (title, rows) => `<div class="card"><strong>${title}</strong>${rows.map((r) => `<div class="cl">${r}</div>`).join('')}</div>`;
const TIMES = ['Morning', 'Midday', 'Afternoon', 'Evening', 'Night'];

export default {
  slug: 'carers-emergency-plan',
  title: "A carer's emergency plan",
  short: "Carer's emergency plan",
  description: "A printable emergency plan for unpaid carers, so someone else can step in if you suddenly cannot care.",
  lead: 'If something happened to you, would someone know how to look after the person you care for? This plan puts everything in one place: <strong>routines</strong>, <strong>medicines</strong>, <strong>contacts</strong> and <strong>who to call</strong>, plus a card to carry in your wallet.',
  badges: ['Routines and care needs', 'Medicines and contacts', 'Who can step in', 'Wallet card to cut out'],
  eyebrow: 'Free printable plan',
  sources: [['GOV.UK, Carer\'s Allowance', 'https://www.gov.uk/carers-allowance'], ['Carers UK', 'https://www.carersuk.org/']],
  help: '<table><tbody><tr><td><strong>Carers UK</strong> helpline</td><td>0808 808 7777</td></tr><tr><td><strong>Your local council</strong></td><td>Ask for a carer\'s assessment, and whether they run a carers\' emergency card scheme</td></tr></tbody></table>',
  body: [
    page('Start here', 'Why make a plan', `
      <p>An emergency plan means that if you are ill, in hospital or in an accident, someone can step in quickly and safely. Fill it in with the person you care for, if you can, and update it when things change.</p>
      ${ul(['Keep it somewhere easy to find, and tell your back-up people where it is.', 'Give a copy to the people named in the plan.', 'Carry the wallet card, so anyone who finds you knows someone depends on you.', 'Ask your council whether it runs a <strong>carers\' emergency card</strong> scheme. Some will arrange emergency care if you register.', 'A free <strong>carer\'s assessment</strong> from the council can include planning for emergencies.'])}
      <h3>About the person I care for</h3>
      ${fields(['Name', 'Date of birth', 'Address', 'NHS number', 'Conditions', 'Allergies', 'How they communicate best', 'Things that upset them, and what calms them'])}
    `),
    page('Daily care', 'Routines and care needs', `
      ${table(['Time', 'What they need help with, and how'], TIMES.map((t) => [`<strong>${t}</strong>`, '']), 'fill tall')}
      ${lined('Mobility and equipment (for example hoist, wheelchair, stairlift) and how to use it', 26)}
      ${lined('Eating and drinking (diet, preferences, help needed)', 22)}
    `),
    page('Medicines and contacts', 'Medicines and important people', `
      ${table(['Medicine', 'Dose', 'When', 'Where it is kept'], Array.from({ length: 7 }, () => ['', '', '', '']), 'fill short')}
      ${table(['Who', 'Name', 'Phone'], [['First person to call', '', ''], ['Second person to call', '', ''], ['GP surgery', '', ''], ['Care agency or support worker', '', ''], ['Social worker', '', ''], ['Pharmacy', '', ''], ['Council social care team', '', '']], 'fill short')}
      ${lined('Keys, alarms, pets and anything else someone stepping in needs to know', 24)}
    `),
    page('Cut out and keep', 'Wallet cards', `
      <p class="small">Cut out a card and keep it in your purse, wallet or phone case.</p>
      ${card('I am a carer', ['Someone depends on me for care.', 'Name:', 'Address:', 'Please call:', 'Phone:'])}${card('I am a carer', ['Someone depends on me for care.', 'Name:', 'Address:', 'Please call:', 'Phone:'])}
      ${box('<p>If you are worried about the person you care for and cannot reach anyone, call the council\'s social care team. Out of hours, most councils have an emergency duty team. In an emergency, call <strong>999</strong>.</p>', 'danger')}
    `),
  ].join(''),
};
