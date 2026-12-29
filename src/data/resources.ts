/** Free printable resources, listed on /resources/ in groups. Files live in public/guides/. */
export const RESOURCE_GROUPS = [
  'Benefit forms and challenges',
  'Health and daily life',
  'Children and families',
  'Work, money and carers',
] as const;

export const RESOURCES = [
  {
    group: 'Benefit forms and challenges',
    title: 'How to fill in your PIP form',
    href: '/guides/how-to-fill-in-your-pip-form.pdf',
    pages: 25,
    audience: 'For adults claiming PIP',
    icon: 'document',
    blurb:
      'A question by question guide to the PIP "How your disability affects you" form, with what scores points, example answers, a symptom diary and a checklist before you send it.',
    related: { label: 'PIP guide', href: '/benefits/pip/' },
  },
  {
    group: 'Benefit forms and challenges',
    title: 'My weekly PIP symptom log',
    href: '/guides/weekly-pip-symptom-log.pdf',
    pages: 12,
    audience: 'For adults claiming or getting PIP',
    icon: 'clock',
    blurb:
      'A 4 week log based on the 12 PIP activities. Use quick codes each day to record help, aids, safety and time taken, plus pain, tiredness, sleep and mood, then pull it together into a summary for your form, assessment or a change of circumstances.',
    related: { label: 'The PIP activities', href: '/benefits/pip/activities/' },
  },
  {
    group: 'Benefit forms and challenges',
    title: 'PIP assessment preparation pack',
    href: '/guides/pip-assessment-pack.pdf',
    pages: 6,
    audience: 'For adults with a PIP assessment coming up',
    icon: 'check',
    blurb:
      'What to do before your assessment, a what to bring checklist, a one page summary of how the 12 activities affect you, tips for the day and a notes sheet for anyone who comes with you.',
    related: { label: 'The PIP assessment', href: '/benefits/pip/assessment/' },
  },
  {
    group: 'Benefit forms and challenges',
    title: 'How to fill in your Attendance Allowance form',
    href: '/guides/attendance-allowance-form-guide.pdf',
    pages: 11,
    audience: 'For people over State Pension age',
    icon: 'document',
    blurb:
      'What the form asks about personal care and supervision, day and night, with things to write about, an example answer, a day and night diary and a checklist before you send it.',
    related: { label: 'Attendance Allowance guide', href: '/benefits/attendance-allowance/' },
  },
  {
    group: 'Benefit forms and challenges',
    title: 'How to fill in the UC50 or ESA50 form',
    href: '/guides/uc50-questionnaire-guide.pdf',
    pages: 7,
    audience: 'For people claiming Universal Credit or ESA with a health condition',
    icon: 'document',
    blurb:
      'The Work Capability Assessment explained, all the physical and mental activity areas, the substantial risk rules, notes pages for each area and a checklist before you send the questionnaire.',
    related: { label: 'Work Capability Assessment guide', href: '/benefits/esa/work-capability-assessment/' },
  },
  {
    group: 'Benefit forms and challenges',
    title: 'Challenge a benefit decision: letter templates',
    href: '/guides/challenge-decision-letters.pdf',
    pages: 8,
    audience: 'For anyone who disagrees with a benefit decision',
    icon: 'scales',
    blurb:
      'Five fill in the blanks letters: asking for a mandatory reconsideration, a late request, your assessment report, more time to return a form and sending new evidence. With a reasons planner and a record of your challenge.',
    related: { label: 'How to challenge a PIP decision', href: '/benefits/pip/challenge-a-decision/' },
  },
  {
    group: 'Health and daily life',
    title: 'My health passport',
    href: '/guides/health-passport.pdf',
    pages: 7,
    audience: 'For anyone with a long-term condition',
    icon: 'heart',
    blurb:
      'Record your conditions, medicines, allergies, communication and access needs, what is normal for you and your contacts, to show at appointments, in A&E or to new carers. With wallet cards to cut out.',
    related: { label: 'Health conditions', href: '/conditions/' },
  },
  {
    group: 'Health and daily life',
    title: 'My pacing and energy planner',
    href: '/guides/pacing-planner.pdf',
    pages: 9,
    audience: 'For conditions such as ME/CFS, long COVID, fibromyalgia and lupus',
    icon: 'bolt',
    blurb:
      'How pacing works, an energy list to fill in, 4 weekly plans with rest breaks and energy and symptom scores, and a crash tracker to help you spot warning signs.',
    related: { label: 'ME/CFS guide', href: '/conditions/brain-nerves-and-senses/me-cfs/' },
  },
  {
    group: 'Health and daily life',
    title: 'Going into hospital: a checklist',
    href: '/guides/going-into-hospital.pdf',
    pages: 5,
    audience: 'For anyone with a hospital stay coming up',
    icon: 'check',
    blurb:
      'What to pack, things to sort at home, how a stay can affect PIP, Attendance Allowance, DLA, Carer\'s Allowance and Universal Credit, and a discharge notes page for what you are told before you go home.',
    related: { label: 'Reporting a change for PIP', href: '/benefits/pip/change-of-circumstances/' },
  },
  {
    group: 'Children and families',
    title: "How to fill in your child's DLA form",
    href: '/guides/child-dla-form-guide.pdf',
    pages: 10,
    audience: 'For parents and carers of disabled children under 16',
    icon: 'document',
    blurb:
      'How to compare your child with other children the same age, things to write about for care, supervision, nights and getting around, an example answer, a care diary and a checklist.',
    related: { label: 'DLA for children guide', href: '/benefits/dla/' },
  },
  {
    group: 'Children and families',
    title: 'Our autism planner',
    href: '/guides/our-autism-planner.pdf',
    pages: 33,
    audience: 'For parents and autistic children to use together',
    icon: 'people',
    blurb:
      'A planner and tracker for sleep, food, feelings, meltdowns and routines, with a weekly meal planner, goal plans you work on together, a communication passport, and trackers for SEN support, EHC plans (England) and IDPs (Wales).',
    related: { label: 'Autism guide', href: '/conditions/mental-health/autism/' },
  },
  {
    group: 'Work, money and carers',
    title: 'Asking for reasonable adjustments at work',
    href: '/guides/reasonable-adjustments-pack.pdf',
    pages: 6,
    audience: 'For disabled employees and job seekers',
    icon: 'shield',
    blurb:
      'Your rights in plain English, a template letter or email to your employer, a workplace adjustments passport to agree and keep, and meeting notes.',
    related: { label: 'Access to Work', href: '/support/work-and-study/access-to-work/' },
  },
  {
    group: 'Work, money and carers',
    title: "A carer's emergency plan",
    href: '/guides/carers-emergency-plan.pdf',
    pages: 6,
    audience: 'For unpaid carers',
    icon: 'people',
    blurb:
      'Routines, care needs, medicines and contacts in one place, so someone can step in if you suddenly cannot care, plus "I am a carer" wallet cards.',
    related: { label: "Carers' rights", href: '/support/carers/carers-rights/' },
  },
  {
    group: 'Work, money and carers',
    title: 'Benefits year planner 2027 to 2028',
    href: '/guides/benefits-year-planner-2027.pdf',
    pages: 7,
    audience: 'For anyone getting benefits',
    icon: 'pound',
    blurb:
      'The proposed benefit rates from April 2027, bank holidays that can move your payday, a month by month planner for payments and reviews, and a list of renewals to keep track of.',
    related: { label: 'Benefit rates from April 2027', href: '/articles/benefit-rates-april-2027/' },
  },
  {
    group: 'Work, money and carers',
    title: 'Winter money saving checklist',
    href: '/guides/winter-money-checklist.pdf',
    pages: 5,
    audience: 'For disabled people and carers',
    icon: 'leaf',
    blurb:
      'Tick off help with energy, water, council tax, phone, broadband, TV licence, health costs and benefits, including the Warm Home Discount, Cold Weather Payments and WaterSure.',
    related: { label: 'Money off bills', href: '/support/money-off-bills/' },
  },
] as const;
