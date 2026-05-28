'use client';

import { useState } from 'react';
import { brand } from '@/lib/brand';

const stacks = ['Xero', 'QuickBooks', 'Sage', 'Dext', 'IRIS', 'Other'];
const reviewerBands = ['1–3 reviewers', '4–9 reviewers', '10+ reviewers'];

type Errors = Partial<Record<'firm' | 'name' | 'email', string>>;

export default function PilotForm() {
  const [firm, setFirm] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [reviewers, setReviewers] = useState(reviewerBands[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function toggleStack(s: string) {
    setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!firm.trim()) e.firm = 'Tell us your firm’s name.';
    if (!name.trim()) e.name = 'Who shall we reply to?';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = 'A valid work email, please.';
    return e;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    const body = [
      `Firm: ${firm}`,
      `Contact: ${name}`,
      `Email: ${email}`,
      `Reviewers: ${reviewers}`,
      `Stack: ${picked.length ? picked.join(', ') : 'not specified'}`,
      '',
      message || '(no message)'
    ].join('\n');
    const href = `mailto:${brand.email}?subject=${encodeURIComponent(
      `Pilot enquiry — ${firm}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mx-auto mt-10 max-w-xl rounded-2xl glass-light p-10 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-electric/15 text-electric">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m4 12 5 5L20 6" />
          </svg>
        </div>
        <h3 className="mt-5 font-serif text-2xl text-cream">Request received</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cream/60">
          Your email client should have opened with the details ready to send. We reply to every firm within one
          working day to scope the six-week pilot.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-sm text-electric transition hover:text-electric-400"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputCls =
    'w-full rounded-xl border border-cream/12 bg-ink-800/70 px-4 py-3 text-sm text-cream placeholder:text-cream/30 outline-none transition focus:border-electric/50';

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto mt-10 max-w-xl rounded-2xl glass-light p-6 text-left sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Firm name" error={errors.firm}>
          <input className={inputCls} value={firm} onChange={(e) => setFirm(e.target.value)} placeholder="Ashworth & Co" />
        </Field>
        <Field label="Your name" error={errors.name}>
          <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Ashworth" />
        </Field>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Work email" error={errors.email}>
          <input
            className={inputCls}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@ashworth.co.uk"
          />
        </Field>
        <Field label="Review team size">
          <select className={`${inputCls} appearance-none`} value={reviewers} onChange={(e) => setReviewers(e.target.value)}>
            {reviewerBands.map((b) => (
              <option key={b} value={b} className="bg-ink-800">
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <span className="mb-2 block text-xs uppercase tracking-wide text-cream/45">Your stack</span>
        <div className="flex flex-wrap gap-2">
          {stacks.map((s) => {
            const on = picked.includes(s);
            return (
              <button
                type="button"
                key={s}
                onClick={() => toggleStack(s)}
                className={`rounded-full px-3.5 py-1.5 text-xs transition ${
                  on ? 'bg-electric/15 text-electric ring-1 ring-electric/40' : 'bg-cream/5 text-cream/55 hover:text-cream'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <Field label="Anything we should know? (optional)">
          <textarea
            className={`${inputCls} min-h-[88px] resize-none`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Roughly how many VAT clients, biggest bottleneck, timing…"
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-electric px-7 py-3.5 text-[15px] font-semibold text-ink-900 transition hover:bg-electric-400"
      >
        {brand.cta.primary} →
      </button>
      <p className="mt-3 text-center text-[11px] text-cream/35">
        No commitment to continue. We reply within one working day.
      </p>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-wide text-cream/45">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[11px] text-danger">{error}</span>}
    </label>
  );
}
