'use client';

import { motion } from 'framer-motion';

// Animated gradient-mesh background — drifting forest/gold orbs over deep ink.
// Reads as a living "video" background without shipping a heavy video asset.
export default function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#14201A_0%,#0A0F0C_55%,#0A0F0C_100%)]" />

      {/* drifting orbs */}
      <div className="absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-forest-400/40 blur-[120px] animate-drift-slow" />
      <div className="absolute top-10 right-[-10rem] h-[36rem] w-[36rem] rounded-full bg-electric/15 blur-[130px] animate-drift-slower" />
      <div className="absolute bottom-[-14rem] left-1/3 h-[40rem] w-[40rem] rounded-full bg-electric/10 blur-[140px] animate-drift-slow" />
      <div className="absolute top-1/3 left-1/4 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-[120px] animate-drift-slower" />

      {/* sheen sweep */}
      <motion.div
        className="absolute inset-x-0 top-0 h-px hairline"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* fine grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(249,244,234,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(249,244,234,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(100% 80% at 50% 0%, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(100% 80% at 50% 0%, #000 30%, transparent 75%)'
        }}
      />

      {/* bottom fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink-900" />
    </div>
  );
}
