import { page, box, lined, table, fields, ul } from '../lib/template.mjs';
const card = (title, rows) => `<div class="card"><strong>${title}</strong>${rows.map((r) => `<div class="cl">${r}</div>`).join('')}</div>`;

export default {
  slug: 'health-passport',
  title: 'My health passport',
  short: 'My health passport',
  description: 'A printable health passport to record your conditions, medicines, allergies, access needs and contacts, to share at appointments, in hospital or with carers.',
  lead: 'Keep all your important health information in one place: your <strong>conditions</strong>, <strong>medicines</strong>, <strong>allergies</strong>, the <strong>adjustments</strong> you need and who to <strong>contact</strong>. Show it at appointments, in A&amp;E or to new carers, so you do not have to explain everything again.',
  badges: ['Medicines and allergies', 'Access and communication needs', 'What is normal for me', 'Wallet cards to cut out'],
  eyebrow: 'Free printable record',
  body: [
    page('About me', 'My details', `
      ${fields(['Full name', 'What I like to be called', 'Date of birth', 'NHS number', 'Address', 'Phone', 'Main language, and if I need an interpreter', 'Religion or beliefs that affect my care'])}
      <h3>My conditions</h3>
      ${table(['Condition', 'Since', 'Who treats it'], Array.from({ length: 6 }, () => ['', '', '']), 'fill')}
      ${box('<p class="small">Keep this passport somewhere easy to find, such as in your bag or by the front door, and tell the people close to you where it is. It contains personal information, so do not leave it where strangers can read it.</p>')}
    `),
    page('Medicines', 'My medicines and allergies', `
      ${table(['Medicine', 'Dose', 'When I take it', 'What it is for'], Array.from({ length: 10 }, () => ['', '', '', '']), 'fill')}
      <h3>Allergies and reactions</h3>
      ${table(['Allergic or sensitive to', 'What happens'], Array.from({ length: 4 }, () => ['', '']), 'fill short')}
      <p class="small">You can also see your medicines and allergies in the NHS App. Update this page when anything changes.</p>
    `),
    page('Communication and access', 'What helps me', `
      ${lined('How I communicate best (for example: speak slowly, write things down, BSL, Easy Read, give me time)', 32)}
      ${lined('Things that upset me or make me anxious, and what helps', 32)}
      ${lined('Access needs (for example: wheelchair, hoist, quiet room, first appointment of the day, someone with me)', 32)}
      ${lined('Help I need with eating, drinking, washing, the toilet or moving', 32)}
      ${lined('What is normal for me (for example: my usual blood pressure, how I am on a good day, signs I am becoming unwell)', 32)}
    `),
    page('People', 'My contacts', `
      ${table(['Who', 'Name', 'Phone'], [['Next of kin or emergency contact', '', ''], ['Second emergency contact', '', ''], ['GP surgery', '', ''], ['Consultant or specialist nurse', '', ''], ['Mental health team or care coordinator', '', ''], ['Pharmacy', '', ''], ['Carer or support worker', '', ''], ['Social worker', '', ''], ['Other', '', '']], 'fill')}
      ${fields(['I have a care plan or advance decision: where it is kept', 'I have a lasting power of attorney for health: who'])}
    `),
    page('Cut out and keep', 'Wallet cards', `
      <p class="small">Cut out a card, fold it if you like, and keep it in your purse, wallet or phone case.</p>
      ${card('In an emergency', ['Name:', 'NHS number:', 'Conditions:', 'Allergies:', 'Contact:'])}${card('My medicines', ['', '', '', '', ''])}
      ${card('Please be patient with me', ['I have:', 'It helps if you:', '', 'Contact:', ''])}${card('In an emergency', ['Name:', 'NHS number:', 'Conditions:', 'Allergies:', 'Contact:'])}
      ${box('<p><strong>In an emergency,</strong> call <strong>999</strong>. For urgent help that is not an emergency, call <strong>111</strong> or use 111 online.</p>', 'danger')}
    `),
  ].join(''),
};
