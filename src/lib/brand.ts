// Central brand + content tokens.
// The trading name is still pending a legal/ICAEW naming check — keep it here
// so a rename is a one-line change across the whole site.

export const brand = {
  name: 'I am Accountants',
  shortName: 'IAA',
  // Swap to a product-style name here if the legal check rules out "I am Accountants".
  legalNote: 'A managed AI production service for UK accountancy practices.',
  tagline: 'The AI production cell for UK accountancy firms.',
  subline:
    'Review-ready VAT and month-end packs, prepared by AI and built to your standards — sitting between your ledger stack and your reviewer.',
  email: 'hello@iamaccountants.co.uk',
  cta: { primary: 'Book a pilot', secondary: 'See how it works' }
} as const;

export const stats = [
  { value: '30%+', label: 'time saved per job', sub: 'after partner review' },
  { value: '<60s', label: 'to a draft VAT pack', sub: 'vs hours by hand' },
  { value: '100%', label: 'approval-gated', sub: 'nothing filed without sign-off' },
  { value: '70%+', label: 'gross margin model', sub: 'metered, not “unlimited”' }
];

// Numeric variants for animated counters
export const counters = [
  { to: 30, prefix: '', suffix: '%+', label: 'time saved per job', sub: 'after partner review' },
  { to: 60, prefix: '<', suffix: 's', label: 'to a draft VAT pack', sub: 'vs hours by hand' },
  { to: 100, prefix: '', suffix: '%', label: 'approval-gated', sub: 'nothing filed without sign-off' },
  { to: 70, prefix: '', suffix: '%+', label: 'gross-margin model', sub: 'metered, not “unlimited”' }
];

// Bento grid — varied spans for the godly/21st look
export const bento = [
  {
    span: 'md:col-span-2 md:row-span-2',
    eyebrow: 'The core',
    title: 'A production cell, not a chatbot',
    body: 'You don’t get a box to type into. For every client period, finished VAT and month-end packs arrive — drafted, reconciled, exception-flagged, evidenced. Work product, not suggestions.',
    accent: 'electric',
    big: true
  },
  {
    span: '',
    eyebrow: 'Trust',
    title: 'Built to your review standards',
    body: 'A chartered partner’s methodology, encoded — so output earns reviewer trust on day one.',
    accent: 'gold'
  },
  {
    span: '',
    eyebrow: 'Compliance',
    title: 'Approval-gated by design',
    body: 'No filing. No client advice. Nothing leaves without a named human approver.',
    accent: 'electric'
  },
  {
    span: 'md:col-span-2',
    eyebrow: 'Reach',
    title: 'Cross-stack, deadline-aware',
    body: 'Most tools stop at their own walls. We orchestrate across Xero, Sage, QuickBooks and Dext, and work to the VAT-quarter clock — not office hours.',
    accent: 'gold'
  }
];

export const steps = [
  {
    n: '01',
    title: 'Connect your stack',
    body: 'Xero, QuickBooks, Sage, Dext — read-only. We sit alongside the tools your team already lives in. No migration, no rip-and-replace.'
  },
  {
    n: '02',
    title: 'Agents prepare the pack',
    body: 'For each client period, the production cell drafts the bookkeeping close and VAT return, flags exceptions, and assembles the evidence trail.'
  },
  {
    n: '03',
    title: 'Your reviewer approves',
    body: 'A partner reviews a clean, exception-first pack and approves. Nothing reaches HMRC or a client without a named human sign-off. Ever.'
  }
];

export const pillars = [
  {
    title: 'A production cell, not a chatbot',
    body: 'You don’t get a box to type into. You get finished, review-ready VAT and month-end packs — work product, not suggestions.'
  },
  {
    title: 'Built to your review standards',
    body: 'Our assurance layer encodes a chartered partner’s review methodology and exception taxonomy, so output earns reviewer trust on day one.'
  },
  {
    title: 'Approval-gated by design',
    body: 'No filing. No client-facing advice. No submission without a named Authorised Approver. The compliance spine is wired into the product.'
  },
  {
    title: 'Cross-stack, deadline-aware',
    body: 'Most tools stop at their own walls. We orchestrate across the whole stack and work to the VAT-quarter clock, not office hours.'
  }
];

export const pricing = [
  {
    name: 'Pilot',
    price: '£7,500',
    cadence: '6 weeks',
    blurb: 'Proof on your own historical files. Measured time-saved report, exception pack, audit trail and a go/no-go plan.',
    features: ['Up to 50 client files', 'Your review standards', 'Time-saved + error report', 'No commitment to continue'],
    featured: true
  },
  {
    name: 'Production',
    price: '£1,500',
    cadence: 'per month + usage',
    blurb: 'The live production cell. 100 jobs included, then metered — so cost tracks value, never runs away.',
    features: ['100 jobs / month included', '£15 / extra VAT job', 'Exception inbox + approval queue', 'Full audit trail'],
    featured: false
  },
  {
    name: 'Practice',
    price: 'Custom',
    cadence: 'multi-entity',
    blurb: 'For firms scaling AI across multiple offices or entities, with enhanced SLA and dedicated assurance review.',
    features: ['Multi-entity', 'CT-prep packs', 'Priority SLA', 'Dedicated assurance lead'],
    featured: false
  }
];
