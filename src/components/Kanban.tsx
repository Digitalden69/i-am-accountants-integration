'use client';

import { useState } from 'react';

type Job = { id: string; client: string; work: string; meta: string };
type ColId = 'onboarding' | 'todo' | 'inprogress' | 'signoff' | 'filed';

const columns: { id: ColId; title: string; accent: string }[] = [
  { id: 'onboarding', title: 'Onboarding', accent: 'text-cream/60' },
  { id: 'todo', title: 'To be started', accent: 'text-cream/60' },
  { id: 'inprogress', title: 'Being worked on', accent: 'text-gold-300' },
  { id: 'signoff', title: 'Ready for review', accent: 'text-electric' },
  { id: 'filed', title: 'Filed', accent: 'text-cream/45' }
];

const initial: Record<ColId, Job[]> = {
  onboarding: [
    { id: 'j1', client: 'Harbour Cafe Ltd', work: 'New client setup', meta: 'AML / KYC pending' },
    { id: 'j2', client: 'Vale Motors Ltd', work: 'Connect Xero', meta: 'awaiting access' },
    { id: 'j3', client: 'Netherton Nurseries', work: 'New client setup', meta: 'engagement letter sent' }
  ],
  todo: [
    { id: 'j4', client: 'Riverside Lettings', work: 'VAT Q1', meta: 'due 7 Jun' },
    { id: 'j5', client: 'Ashworth Dental', work: 'Bookkeeping · Apr', meta: '12 receipts' },
    { id: 'j6', client: 'Marsden Mills Ltd', work: 'Bookkeeping · Apr', meta: 'awaiting bank feed' },
    { id: 'j7', client: 'Slaithwaite Stores', work: 'Bookkeeping · Apr', meta: 'Dext · 41 receipts' }
  ],
  inprogress: [
    { id: 'j8', client: 'Pennine Build Co', work: 'VAT Q1', meta: '128 txns · 64%' },
    { id: 'j9', client: 'Calder Logistics Ltd', work: 'VAT Q1', meta: '486 txns · 52%' },
    { id: 'j10', client: 'Saddleworth Interiors', work: 'Month-end · Apr', meta: 'reconciling' },
    { id: 'j11', client: 'Holmfirth Brewing Co', work: 'VAT Q1', meta: '203 txns · 78%' }
  ],
  signoff: [
    { id: 'j12', client: 'Meadow Joinery Ltd', work: 'VAT Q1 — 9-box', meta: '£14,208 · 3 exceptions' },
    { id: 'j13', client: 'Crown Print Ltd', work: 'VAT Q1 — 9-box', meta: '£3,902 reclaim · clean' },
    { id: 'j14', client: 'Holme Valley Vets', work: 'VAT Q1 — 9-box', meta: '£9,415 · clean' },
    { id: 'j15', client: 'Brontë Books Ltd', work: 'VAT Q1 — 9-box', meta: '£1,180 reclaim · 1 flag' }
  ],
  filed: [
    { id: 'j16', client: 'Beck & Sons', work: 'VAT Q4', meta: 'M. Gunby · 12 May' },
    { id: 'j17', client: 'Otley Tiles Ltd', work: 'VAT Q4', meta: 'filed 9 May' },
    { id: 'j18', client: 'Standedge Joinery', work: 'VAT Q4', meta: 'filed 5 May' },
    { id: 'j19', client: 'Honley Hardware Ltd', work: 'VAT Q4', meta: 'filed 4 May' }
  ]
};

export default function Kanban() {
  const [board, setBoard] = useState<Record<ColId, Job[]>>(initial);
  const [dragJob, setDragJob] = useState<{ id: string; from: ColId } | null>(null);
  const [over, setOver] = useState<ColId | null>(null);

  function move(id: string, from: ColId, to: ColId) {
    if (from === to) return;
    setBoard((prev) => {
      const job = prev[from].find((j) => j.id === id);
      if (!job) return prev;
      return {
        ...prev,
        [from]: prev[from].filter((j) => j.id !== id),
        [to]: [job, ...prev[to]]
      };
    });
  }

  const order: ColId[] = columns.map((c) => c.id);

  return (
    <section className="bento p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-lg text-cream">Workflow board</h2>
          <p className="text-xs text-cream/45">Tap the arrows on a card to move it between stages — or drag it on desktop.</p>
        </div>
        <span className="hidden rounded-full bg-electric/15 px-3 py-1 text-xs text-electric sm:inline">
          {Object.values(board).flat().length} jobs
        </span>
      </div>

      {/* Mobile: horizontal swipe through stages. Desktop: 5-up grid. */}
      <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2 md:grid md:grid-cols-3 md:overflow-visible xl:grid-cols-5">
        {columns.map((col) => (
          <div
            key={col.id}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(col.id);
            }}
            onDragLeave={() => setOver((o) => (o === col.id ? null : o))}
            onDrop={() => {
              if (dragJob) move(dragJob.id, dragJob.from, col.id);
              setDragJob(null);
              setOver(null);
            }}
            className={`flex min-h-[220px] w-[78vw] shrink-0 snap-start flex-col rounded-xl border p-2.5 transition sm:w-64 md:w-auto ${
              over === col.id ? 'border-electric/50 bg-electric/5' : 'border-cream/10 bg-ink-800/50'
            }`}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className={`text-xs font-medium uppercase tracking-wide ${col.accent}`}>{col.title}</span>
              <span className="rounded-full bg-cream/5 px-1.5 text-[10px] text-cream/40">{board[col.id].length}</span>
            </div>

            <div className="space-y-2">
              {board[col.id].map((job) => {
                const idx = order.indexOf(col.id);
                return (
                  <div
                    key={job.id}
                    draggable
                    onDragStart={() => setDragJob({ id: job.id, from: col.id })}
                    onDragEnd={() => {
                      setDragJob(null);
                      setOver(null);
                    }}
                    className="group cursor-grab rounded-lg border border-cream/10 bg-ink-700/60 p-2.5 active:cursor-grabbing"
                  >
                    <div className="text-xs font-medium text-cream">{job.client}</div>
                    <div className="mt-0.5 text-[11px] text-cream/55">{job.work}</div>
                    <div className="mt-1.5 font-mono text-[10px] text-cream/40">{job.meta}</div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-cream/8 pt-2">
                      <button
                        onClick={() => idx > 0 && move(job.id, col.id, order[idx - 1])}
                        disabled={idx === 0}
                        className="grid h-7 w-7 place-items-center rounded-md border border-cream/10 bg-cream/5 text-cream/60 transition hover:bg-cream/10 hover:text-cream disabled:opacity-20"
                        aria-label={`Move ${job.client} back a stage`}
                        title="Back a stage"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                      </button>
                      <span className="text-[10px] uppercase tracking-[0.15em] text-cream/30">move stage</span>
                      <button
                        onClick={() => idx < order.length - 1 && move(job.id, col.id, order[idx + 1])}
                        disabled={idx === order.length - 1}
                        className="grid h-7 w-7 place-items-center rounded-md border border-electric/30 bg-electric/10 text-electric transition hover:bg-electric/20 disabled:opacity-20"
                        aria-label={`Advance ${job.client} to the next stage`}
                        title="Advance a stage"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
