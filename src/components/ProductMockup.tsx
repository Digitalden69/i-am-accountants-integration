'use client';

import { motion } from 'framer-motion';

// Stylised mini-product window floating in the hero — reads as "the app" without
// shipping a screenshot. Mirrors the real dashboard's language.
export default function ProductMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative mx-auto w-full max-w-3xl"
      style={{ perspective: 1200 }}
    >
      <div className="glow-electric overflow-hidden rounded-2xl border border-cream/10 bg-ink-800/90 backdrop-blur-xl">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-electric/70" />
          <span className="ml-3 font-mono text-[11px] text-cream/40">production · VAT close</span>
          <span className="ml-auto rounded-full bg-electric/15 px-2.5 py-0.5 font-mono text-[10px] text-electric">
            LIVE
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px bg-cream/5 sm:grid-cols-3">
          {/* mini job board */}
          <div className="bg-ink-800 p-4 sm:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wide text-cream/45">Job board</span>
              <span className="font-mono text-[10px] text-cream/30">38 in production</span>
            </div>
            <div className="space-y-2">
              {[
                { c: 'Meadow Joinery Ltd', s: 'Ready for review', tone: 'electric', meta: '3 exceptions' },
                { c: 'Pennine Build Co', s: 'Agent preparing', tone: 'gold', meta: '128 txns · 64%' },
                { c: 'Crown Print Ltd', s: 'Ready for review', tone: 'electric', meta: 'clean' }
              ].map((j) => (
                <div key={j.c} className="flex items-center justify-between rounded-lg border border-cream/8 bg-ink-700/40 px-3 py-2.5">
                  <div>
                    <div className="text-xs font-medium text-cream">{j.c}</div>
                    <div className="font-mono text-[10px] text-cream/35">{j.meta}</div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[9px] ${
                      j.tone === 'electric' ? 'bg-electric/15 text-electric' : 'bg-gold/15 text-gold-300'
                    }`}
                  >
                    {j.s}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* mini approval rail */}
          <div className="bg-ink-800 p-4">
            <span className="text-[11px] uppercase tracking-wide text-cream/45">Approve</span>
            <div className="mt-3 rounded-lg border border-electric/25 bg-electric/5 p-3">
              <div className="text-xs font-medium text-cream">VAT Q1 — 9-box</div>
              <div className="mt-1 font-serif text-lg text-electric">£14,208</div>
              <div className="font-mono text-[10px] text-cream/35">payable · HMRC</div>
              <div className="mt-3 rounded-md bg-cream py-1.5 text-center text-[11px] font-medium text-ink-900">
                Approve
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-cream/35">
              <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse-glow" />
              agents healthy
            </div>
          </div>
        </div>
      </div>

      {/* floating exception chip */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-4 -top-5 hidden rounded-xl glass-light px-3 py-2 md:block"
      >
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-gold-300">
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3 2.5 20h19L12 3Z" />
            <path d="M12 10v4M12 17.5h.01" />
          </svg>
          exception flagged
        </div>
        <div className="text-[11px] text-cream/70">Mixed-rate VAT — needs review</div>
      </motion.div>
    </motion.div>
  );
}
