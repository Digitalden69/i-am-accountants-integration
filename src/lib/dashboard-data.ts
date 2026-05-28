// Mock data for the firm-facing dashboard shell (design-only, no backend).
// Populated to look like a real small UK practice mid-quarter — ~24 clients,
// a full VAT/month-end production book, exceptions, approvals and audit trail.

export const kpis = [
  { label: 'Jobs in production', value: '47', delta: '+9 today', tone: 'cream' },
  { label: 'Awaiting your review', value: '14', delta: '6 due today', tone: 'gold' },
  { label: 'Exceptions open', value: '11', delta: '3 high', tone: 'danger' },
  { label: 'Hours released (mo)', value: '318', delta: '+46 vs last', tone: 'mint' }
] as const;

// Practice goals — progress to target (higher is better). Drives the goals widget.
export const goals = [
  { label: 'Q1 VAT returns filed', current: 31, target: 42, note: 'Deadline 7 Aug', tone: 'electric' },
  { label: 'Month-end closes (May)', current: 19, target: 26, note: 'Period close', tone: 'gold' },
  { label: 'Hours released this month', current: 318, target: 400, note: 'vs target', tone: 'electric' },
  { label: 'New clients onboarded (Q1)', current: 8, target: 12, note: 'Growth target', tone: 'gold' }
] as const;

export const board = [
  {
    stage: 'Gathering data',
    jobs: [
      { client: 'Meadow Joinery Ltd', work: 'VAT Q1', meta: 'Xero · 3 docs pending' },
      { client: 'Harbour Cafe Ltd', work: 'Bookkeeping · Apr', meta: 'Dext · 12 receipts' }
    ]
  },
  {
    stage: 'Agent preparing',
    jobs: [
      { client: 'Pennine Build Co', work: 'VAT Q1', meta: '128 txns · 64%' },
      { client: 'Ashworth Dental', work: 'Bookkeeping · Apr', meta: 'reconciling' },
      { client: 'Riverside Lettings', work: 'VAT Q1', meta: '212 txns · 31%' }
    ]
  },
  {
    stage: 'Ready for review',
    jobs: [
      { client: 'Meadow Joinery Ltd', work: 'VAT Q1', meta: '3 exceptions', ready: true },
      { client: 'Crown Print Ltd', work: 'VAT Q1', meta: 'clean', ready: true }
    ]
  },
  {
    stage: 'Approved · filed by firm',
    jobs: [
      { client: 'Beck & Sons', work: 'VAT Q4', meta: 'signed off · M. Gunby' },
      { client: 'Otley Tiles Ltd', work: 'VAT Q4', meta: 'signed off' }
    ]
  }
];

export const exceptions = [
  { client: 'Riverside Lettings', issue: 'VAT treatment unclear — mixed residential/commercial rent', sev: 'high' },
  { client: 'Pennine Build Co', issue: 'CIS deduction not matched to subcontractor invoice', sev: 'high' },
  { client: 'Calder Logistics Ltd', issue: 'Fuel scale charge vs actual mileage — method needs confirming', sev: 'high' },
  { client: 'Meadow Joinery', issue: 'Duplicate supplier payment flagged — £1,240', sev: 'med' },
  { client: 'Ashworth Dental', issue: 'Exempt vs zero-rated supply needs confirming', sev: 'med' },
  { client: 'Saddleworth Interiors', issue: 'Reverse-charge VAT on EU service invoice unposted', sev: 'med' },
  { client: 'Holme Valley Vets', issue: 'Asset purchase £4,800 — capital vs expense', sev: 'med' },
  { client: 'Brontë Books Ltd', issue: 'Margin scheme vs standard VAT on used stock', sev: 'med' },
  { client: 'Harbour Cafe', issue: 'Missing fuel receipt for mileage claim', sev: 'low' },
  { client: 'Dewsbury Tiles', issue: 'Unreconciled bank line — £312 Stripe payout', sev: 'low' },
  { client: 'Vale Motors Ltd', issue: 'Director loan repayment miscoded to drawings', sev: 'low' }
];

export const approvals = [
  { client: 'Meadow Joinery Ltd', pack: 'VAT Q1 return — 9-box', figure: '£14,208.40 payable', age: 'ready 12m ago' },
  { client: 'Crown Print Ltd', pack: 'VAT Q1 return — 9-box', figure: '£3,902.10 reclaim', age: 'ready 1h ago' },
  { client: 'Holme Valley Vets', pack: 'VAT Q1 return — 9-box', figure: '£9,415.00 payable', age: 'ready 1h ago' },
  { client: 'Saddleworth Interiors', pack: 'Month-end close — Apr', figure: '£212k turnover', age: 'ready 2h ago' },
  { client: 'Calder Logistics Ltd', pack: 'VAT Q1 return — 9-box', figure: '£22,640.85 payable', age: 'ready 3h ago' },
  { client: 'Dewsbury Tiles', pack: 'Bookkeeping close — Apr', figure: '£48k turnover', age: 'ready 4h ago' },
  { client: 'Brontë Books Ltd', pack: 'VAT Q1 return — 9-box', figure: '£1,180.20 reclaim', age: 'ready yesterday' }
];

export const audit = [
  { t: '09:42', who: 'Agent', act: 'Drafted VAT pack for Meadow Joinery Ltd (Q1)' },
  { t: '09:41', who: 'Agent', act: 'Flagged 3 exceptions on Meadow Joinery Ltd' },
  { t: '09:38', who: 'Agent', act: 'Drafted VAT pack for Holme Valley Vets (Q1)' },
  { t: '09:31', who: 'S. Hart', act: 'Approved month-end close — Otley Tiles Ltd' },
  { t: '09:18', who: 'M. Gunby', act: 'Approved VAT Q4 — Beck & Sons' },
  { t: '09:05', who: 'Agent', act: 'Reconciled 1,284 transactions across 6 clients' },
  { t: '08:55', who: 'Agent', act: 'Pulled 212 transactions from Xero — Riverside Lettings' },
  { t: '08:47', who: 'Agent', act: 'Flagged reverse-charge VAT — Saddleworth Interiors' },
  { t: '08:40', who: 'T. Easton', act: 'Reviewed exception — Pennine Build Co (CIS)' },
  { t: '08:33', who: 'Agent', act: 'Captured 12 receipts via Dext — Harbour Cafe Ltd' },
  { t: '08:30', who: 'System', act: 'Daily VAT-deadline sweep — 6 returns due this week' },
  { t: '08:12', who: 'Agent', act: 'Started bookkeeping close — Ashworth Dental (Apr)' },
  { t: '08:02', who: 'M. Gunby', act: 'Returned pack for rework — Vale Motors Ltd' },
  { t: '07:55', who: 'System', act: 'Synced ledgers — Xero (5), Sage (2), QuickBooks (2)' }
];

export const agentHealth = [
  { name: 'Bookkeeping cell', status: 'Healthy', up: '99.97%', jobs: '1,284', latency: '42s avg', note: 'All clients reconciling on schedule.' },
  { name: 'VAT draft cell', status: 'Healthy', up: '99.95%', jobs: '486', latency: '58s avg', note: '9-box packs drafting within SLA.' },
  { name: 'Exception router', status: 'Healthy', up: '100%', jobs: '312', latency: '4s avg', note: 'Routing flags to the right reviewer.' },
  { name: 'Ledger sync (Xero/Sage)', status: 'Degraded', up: '98.1%', jobs: '2,940', latency: '6m avg', note: 'Sage API throttling — retries succeeding, slower pulls.' }
] as const;

// Client roster for the Clients view (~24 — a realistic small-practice book).
export const clients = [
  { name: 'Meadow Joinery Ltd', stack: 'Xero', plan: 'VAT + bookkeeping', open: 2, status: 'Active', lastFiled: 'VAT Q4 · 12 May', reviewer: 'M. Gunby' },
  { name: 'Pennine Build Co', stack: 'Xero', plan: 'VAT + CIS', open: 2, status: 'Active', lastFiled: 'VAT Q4 · 9 May', reviewer: 'M. Gunby' },
  { name: 'Riverside Lettings', stack: 'QuickBooks', plan: 'VAT only', open: 1, status: 'Active', lastFiled: 'VAT Q4 · 30 Apr', reviewer: 'S. Hart' },
  { name: 'Ashworth Dental', stack: 'Xero', plan: 'Bookkeeping', open: 1, status: 'Active', lastFiled: 'Mar close · 28 Apr', reviewer: 'S. Hart' },
  { name: 'Crown Print Ltd', stack: 'Sage', plan: 'VAT + bookkeeping', open: 1, status: 'Active', lastFiled: 'VAT Q4 · 6 May', reviewer: 'M. Gunby' },
  { name: 'Calder Logistics Ltd', stack: 'Sage', plan: 'VAT + bookkeeping', open: 2, status: 'Active', lastFiled: 'VAT Q4 · 11 May', reviewer: 'T. Easton' },
  { name: 'Holme Valley Vets', stack: 'Xero', plan: 'VAT + CT-prep', open: 1, status: 'Active', lastFiled: 'VAT Q4 · 8 May', reviewer: 'M. Gunby' },
  { name: 'Saddleworth Interiors', stack: 'QuickBooks', plan: 'VAT + bookkeeping', open: 1, status: 'Active', lastFiled: 'Mar close · 2 May', reviewer: 'S. Hart' },
  { name: 'Brontë Books Ltd', stack: 'FreeAgent', plan: 'VAT only', open: 1, status: 'Active', lastFiled: 'VAT Q4 · 1 May', reviewer: 'P. Shah' },
  { name: 'Dewsbury Tiles', stack: 'Sage', plan: 'Bookkeeping', open: 1, status: 'Active', lastFiled: 'Mar close · 29 Apr', reviewer: 'P. Shah' },
  { name: 'Holmfirth Brewing Co', stack: 'Xero', plan: 'VAT + bookkeeping', open: 1, status: 'Active', lastFiled: 'VAT Q4 · 7 May', reviewer: 'T. Easton' },
  { name: 'Standedge Joinery', stack: 'Xero', plan: 'VAT + CIS', open: 0, status: 'Active', lastFiled: 'VAT Q4 · 5 May', reviewer: 'M. Gunby' },
  { name: 'Marsden Mills Ltd', stack: 'Sage', plan: 'VAT + bookkeeping', open: 1, status: 'Active', lastFiled: 'Mar close · 27 Apr', reviewer: 'S. Hart' },
  { name: 'Greenfield Garden Co', stack: 'QuickBooks', plan: 'VAT only', open: 0, status: 'Active', lastFiled: 'VAT Q4 · 3 May', reviewer: 'P. Shah' },
  { name: 'Slaithwaite Stores', stack: 'Dext', plan: 'Bookkeeping', open: 1, status: 'Active', lastFiled: 'Mar close · 25 Apr', reviewer: 'P. Shah' },
  { name: 'Honley Hardware Ltd', stack: 'Xero', plan: 'VAT + bookkeeping', open: 0, status: 'Active', lastFiled: 'VAT Q4 · 4 May', reviewer: 'T. Easton' },
  { name: 'Emley Moor Media', stack: 'FreeAgent', plan: 'VAT only', open: 0, status: 'Active', lastFiled: 'VAT Q4 · 2 May', reviewer: 'P. Shah' },
  { name: 'Kirkburton Kitchens', stack: 'Xero', plan: 'VAT + CIS', open: 1, status: 'Active', lastFiled: 'VAT Q4 · 10 May', reviewer: 'M. Gunby' },
  { name: 'Beck & Sons', stack: 'Sage', plan: 'VAT only', open: 0, status: 'Active', lastFiled: 'VAT Q4 · 12 May', reviewer: 'M. Gunby' },
  { name: 'Otley Tiles Ltd', stack: 'QuickBooks', plan: 'VAT only', open: 0, status: 'Active', lastFiled: 'VAT Q4 · 9 May', reviewer: 'S. Hart' },
  { name: 'Wessenden Water Ltd', stack: 'Xero', plan: 'VAT + bookkeeping', open: 0, status: 'Active', lastFiled: 'Mar close · 26 Apr', reviewer: 'T. Easton' },
  { name: 'Harbour Cafe Ltd', stack: 'Dext', plan: 'Bookkeeping', open: 1, status: 'Onboarding', lastFiled: '—', reviewer: 'Unassigned' },
  { name: 'Vale Motors Ltd', stack: 'Xero', plan: 'VAT + bookkeeping', open: 1, status: 'Onboarding', lastFiled: '—', reviewer: 'Unassigned' },
  { name: 'Netherton Nurseries', stack: 'QuickBooks', plan: 'VAT only', open: 0, status: 'Onboarding', lastFiled: '—', reviewer: 'Unassigned' }
] as const;

// Connected ledger/data sources for the Settings view.
export const integrations = [
  { name: 'Xero', kind: 'Ledger', status: 'Connected', detail: '11 client orgs · read-only', tone: 'electric' },
  { name: 'Sage', kind: 'Ledger', status: 'Connected', detail: '5 client orgs · read-only', tone: 'electric' },
  { name: 'QuickBooks', kind: 'Ledger', status: 'Connected', detail: '5 client orgs · read-only', tone: 'electric' },
  { name: 'FreeAgent', kind: 'Ledger', status: 'Connected', detail: '3 client orgs · read-only', tone: 'electric' },
  { name: 'Dext', kind: 'Documents', status: 'Connected', detail: 'receipt + invoice capture', tone: 'electric' },
  { name: 'IRIS', kind: 'Compliance', status: 'Not connected', detail: 'optional CT-prep export', tone: 'muted' },
  { name: 'HMRC VAT gateway', kind: 'Filing', status: 'Firm-held', detail: 'we never hold filing credentials', tone: 'gold' }
] as const;

// Practice team / reviewers for the Settings view.
export const team = [
  { name: 'Matthew Gunby', role: 'Assurance lead · approver', initials: 'MG', tone: 'gold' },
  { name: 'Sarah Hart', role: 'Senior reviewer · approver', initials: 'SH', tone: 'electric' },
  { name: 'Tom Easton', role: 'Reviewer', initials: 'TE', tone: 'electric' },
  { name: 'Priya Shah', role: 'Reviewer', initials: 'PS', tone: 'electric' }
] as const;
