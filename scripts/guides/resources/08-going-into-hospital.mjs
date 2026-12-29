import { page, box, lined, check, table, ul, cols, fields } from '../lib/template.mjs';

export default {
  slug: 'going-into-hospital',
  title: 'Going into hospital: a checklist',
  short: 'Going into hospital',
  description: 'A printable checklist for going into hospital: what to pack, who to tell, benefit rules such as the 28 day rule, and discharge notes.',
  lead: 'A checklist to help you get ready for a <strong>hospital stay</strong>: what to pack, who to tell, how a stay can affect your <strong>benefits</strong>, and space to write down what you are told before you go home.',
  badges: ['What to pack', 'Who to tell', 'Benefits and the 28 day rule', 'Discharge notes'],
  eyebrow: 'Free printable checklist',
  sources: [['GOV.UK, PIP: report a change to your circumstances', 'https://www.gov.uk/pip/change-of-circumstances'], ['GOV.UK, Carer\'s Allowance', 'https://www.gov.uk/carers-allowance'], ['GOV.UK, Help with health costs: travel', 'https://www.gov.uk/government/publications/healthcare-travel-costs-scheme-instructions-and-guidance-for-the-nhs']],
  body: [
    page('Before you go', 'What to pack', `
      ${cols(check(['Your appointment or admission letter', 'Your medicines in their boxes, and a list of doses', 'Your health passport, if you have one', 'Phone, charger and a long cable', 'Glasses, hearing aids, dentures and their cases', 'Mobility aids, such as a stick or frame, labelled with your name', 'Comfortable clothes, nightwear, slippers with a grip', 'Toiletries, towel and a hairbrush']),
      check(['Some cash or a card for small things', 'Earplugs, an eye mask and headphones', 'Something to read or do', 'Snacks, if you are allowed', 'Pads or continence products you use', 'Phone numbers written down', 'Any equipment you use at night, such as a CPAP machine', 'Your NHS number']))}
      ${box('<p><strong>Do not bring</strong> large amounts of money, jewellery or valuables.</p>')}
      <h3>At home</h3>
      ${check(['Arrange care for anyone you look after, and for pets', 'Cancel deliveries, or ask a neighbour to take them in', 'Leave a key with someone you trust', 'Empty the fridge of things that will go off', 'Check bills will be paid while you are away'])}
    `),
    page('Who to tell', 'Benefits and a hospital stay', `
      <p>Some benefits are affected by a stay in an <strong>NHS hospital</strong>, so tell the right people. Payments usually start again when you go home, as long as you tell them.</p>
      ${table(['If you get', 'What usually happens', 'Tell'], [['<strong>PIP</strong> or <strong>Attendance Allowance</strong> (adults)', 'Payments stop after <strong>28 days</strong> in hospital. Stays that are 28 days or less apart are added together', 'PIP enquiry line 0800 121 4433, or the Attendance Allowance helpline 0800 731 0122'], ['<strong>DLA</strong> (children under 18)', 'Usually carries on', 'The DLA helpline 0800 121 4600'], ['<strong>Carer\'s Allowance</strong>, if the person you care for goes into hospital', 'It carries on only while they still get their disability benefit, which for adults usually stops after 28 days in hospital. Tell the DWP if the stay will be more than 12 weeks', 'The Carer\'s Allowance Unit'], ['<strong>Carer\'s Allowance</strong>, if you go into hospital', 'You can usually keep it during a short stay. Tell the DWP if you will be in hospital for more than 12 weeks', 'The Carer\'s Allowance Unit'], ['<strong>Universal Credit</strong>', 'Tell your work coach. Ask about any changes to your commitments and housing costs', 'Your Universal Credit journal']])}
      ${box('<p>Rules can change, and some are complicated. If you are in hospital for a long time, ask the hospital\'s <strong>discharge team</strong> or a free adviser such as Citizens Advice to check your benefits.</p>', 'care')}
      <h3>Other people to tell</h3>
      ${check(['Your employer, if you work', 'Your carers or care agency', 'Your landlord or housing officer, if you will be away a long time', 'Your bank, if someone will need to help you with money'])}
      <p class="small">If you get certain benefits, you may be able to claim back the cost of travel to and from hospital through the Healthcare Travel Costs Scheme. Ask at the hospital.</p>
    `),
    page('Going home', 'My discharge notes', `
      <p class="small">Before you leave, ask these questions and write down the answers. You can ask a nurse, doctor or someone with you to help.</p>
      ${fields(['Date I went in', 'Date I came home', 'Ward and phone number', 'Name of the doctor or nurse who discharged me'])}
      ${lined('What was wrong, and what treatment I had', 30)}
      ${lined('Changes to my medicines (new, stopped or different doses)', 30)}
      ${lined('Follow-up appointments, tests or results to chase', 26)}
      ${lined('Help I need at home, and who is arranging it', 26)}
      ${lined('Warning signs to look out for, and who to call', 26)}
      ${box('<p>You should get a <strong>discharge summary</strong>, and one should be sent to your GP. Ask for a copy. If you need care at home, ask for a <strong>needs assessment</strong> before you leave. If you are struggling once you are home, contact your GP or call <strong>111</strong>.</p>', 'good')}
    `),
  ].join(''),
};
