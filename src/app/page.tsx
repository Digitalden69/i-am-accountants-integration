import Nav from '@/components/Nav';
import AuroraBackground from '@/components/AuroraBackground';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import Marquee from '@/components/Marquee';
import ProductMockup from '@/components/ProductMockup';
import PilotForm from '@/components/PilotForm';
import { brand, counters, steps, bento, pricing } from '@/lib/brand';

export default function Home() {
  return (
    <main id="top" className="grain relative min-h-screen overflow-hidden">
      <Nav />

      {/* ============ HERO ============ */}
      <section className="relative px-6 pt-36 pb-20">
        <AuroraBackground />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-electric">
              <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse-glow" />
              For UK accountancy firms
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-7 font-serif text-5xl font-medium leading-[1.0] tracking-tight text-cream md:text-[5.5rem]">
              Your firm’s
              <br />
              <span className="text-gradient-electric glow-text">AI production cell</span>.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-cream/65 md:text-xl">
              {brand.subline}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#pilot"
                className="group inline-flex items-center gap-2 rounded-full bg-electric px-7 py-3.5 text-[15px] font-semibold text-ink-900 transition hover:bg-electric-400"
              >
                {brand.cta.primary}
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full glass-light px-7 py-3.5 text-[15px] font-medium text-cream transition hover:border-electric/40"
              >
                {brand.cta.secondary}
              </a>
            </div>
          </Reveal>

          <div className="mt-16">
            <ProductMockup />
          </div>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <section className="relative border-y border-cream/10 bg-ink-800/40 py-7">
        <p className="mb-4 text-center text-xs uppercase tracking-[0.2em] text-cream/40">
          Works across the stack your team already lives in
        </p>
        <Marquee />
      </section>

      {/* ============ COUNTERS ============ */}
      <section className="relative mx-auto max-w-container px-6 py-24">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {counters.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06} className="text-center">
              <div className="font-serif text-5xl text-gradient-electric md:text-6xl">
                <Counter to={c.to} prefix={c.prefix} suffix={c.suffix} />
              </div>
              <div className="mt-3 text-sm font-medium text-cream">{c.label}</div>
              <div className="mt-0.5 text-xs text-cream/45">{c.sub}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="relative mx-auto max-w-container px-6 py-20">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.2em] text-electric">How it works</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-serif text-4xl text-cream md:text-5xl">
            Three steps. Finished work.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.1}>
              <div className="bento bento-spot h-full p-8">
                <div className="font-mono text-sm text-electric">{step.n}</div>
                <h3 className="mt-4 font-serif text-2xl text-cream">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-cream/60">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ BENTO — WHY US ============ */}
      <section id="why" className="relative border-y border-cream/10 bg-ink-800/30">
        <div className="mx-auto max-w-container px-6 py-24">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-electric">Why us</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl text-cream md:text-5xl">
              The premium isn’t the AI. It’s the trust around it.
            </h2>
          </Reveal>
          <div className="mt-14 grid auto-rows-[minmax(180px,auto)] gap-5 md:grid-cols-3">
            {bento.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.07} className={b.span}>
                <div className={`bento ${b.big ? 'bento-spot' : ''} flex h-full flex-col p-8`}>
                  <span
                    className={`text-xs uppercase tracking-[0.2em] ${
                      b.accent === 'electric' ? 'text-electric' : 'text-gold-300'
                    }`}
                  >
                    {b.eyebrow}
                  </span>
                  <h3 className={`mt-3 font-serif text-cream ${b.big ? 'text-3xl md:text-4xl' : 'text-xl'}`}>
                    {b.title}
                  </h3>
                  <p className={`mt-3 leading-relaxed text-cream/60 ${b.big ? 'text-base md:max-w-md' : 'text-sm'}`}>
                    {b.body}
                  </p>
                  {b.big && (
                    <div className="mt-auto pt-6">
                      <div className="inline-flex items-center gap-2 rounded-full bg-electric/10 px-3 py-1.5 font-mono text-xs text-electric">
                        <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse-glow" />
                        work product, not suggestions
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section id="pricing" className="relative mx-auto max-w-container px-6 py-24">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.2em] text-electric">Pricing</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-serif text-4xl text-cream md:text-5xl">
            Prove it on your files first.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-cream/55">
            Metered, never “unlimited”. You see the value before you commit — and the cost never runs away from it.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pricing.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08}>
              <div
                className={`flex h-full flex-col rounded-2xl p-8 ${
                  tier.featured ? 'bento bento-spot ring-1 ring-electric/40' : 'bento'
                }`}
              >
                {tier.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-electric/15 px-3 py-1 text-[11px] uppercase tracking-wide text-electric">
                    Start here
                  </span>
                )}
                <h3 className="font-serif text-2xl text-cream">{tier.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl text-cream">{tier.price}</span>
                  <span className="text-sm text-cream/45">/ {tier.cadence}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-cream/60">{tier.blurb}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-cream/70">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg viewBox="0 0 24 24" className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? 'text-electric' : 'text-gold'}`} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#pilot"
                  className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 text-sm font-medium transition ${
                    tier.featured
                      ? 'bg-electric text-ink-900 hover:bg-electric-400'
                      : 'glass-light text-cream hover:border-electric/40'
                  }`}
                >
                  {tier.name === 'Practice' ? 'Talk to us' : brand.cta.primary}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section id="pilot" className="relative overflow-hidden border-t border-cream/10">
        <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_120%,#1F4030_0%,transparent_70%)]" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/10 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl px-6 py-32 text-center">
          <Reveal>
            <h2 className="font-serif text-4xl leading-tight text-cream md:text-6xl">
              Run a pilot on{' '}
              <span className="text-gradient-electric">50 of your own files</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-cream/65">
              Six weeks. Your data, your review standards. A measured time-saved report and a clear go/no-go.
              No commitment to continue.
            </p>
            <PilotForm />
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-cream/10 bg-ink-900">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-cream/40 md:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-electric to-gold text-ink-900 font-serif font-semibold">
              i
            </span>
            <span className="font-serif text-cream/70">{brand.name}</span>
          </div>
          <p className="max-w-md text-center text-xs md:text-right">
            {brand.legalNote} A software and data-processing service to AML-supervised firms — we do not file, advise
            clients, or act as a tax agent.
          </p>
        </div>
      </footer>
    </main>
  );
}
