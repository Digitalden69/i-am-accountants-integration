'use client';

import { brand } from '@/lib/brand';
import { motion } from 'framer-motion';

export default function Nav() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto mt-4 flex max-w-container items-center justify-between rounded-full glass px-5 py-3 md:px-7">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-gold-300 to-gold text-ink-900 font-serif text-lg font-semibold">
            i
          </span>
          <span className="font-serif text-[17px] tracking-tight text-cream">{brand.name}</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-cream/70 md:flex">
          <a href="#how" className="transition hover:text-cream">How it works</a>
          <a href="#why" className="transition hover:text-cream">Why us</a>
          <a href="#pricing" className="transition hover:text-cream">Pricing</a>
          <a href="/dashboard" className="transition hover:text-cream">Dashboard</a>
        </nav>
        <a
          href="#pilot"
          className="rounded-full bg-electric px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-electric-400"
        >
          {brand.cta.primary}
        </a>
      </div>
    </motion.header>
  );
}
