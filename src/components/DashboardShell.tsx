'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { brand } from '@/lib/brand';
import {
  kpis,
  goals,
  exceptions,
  approvals,
  audit,
  agentHealth,
  clients,
  integrations,
  team
} from '@/lib/dashboard-data';
import Kanban from '@/components/Kanban';

type View =
  | 'overview'
  | 'board'
  | 'exceptions'
  | 'approvals'
  | 'clients'
  | 'audit'
  | 'health'
  | 'settings';

const NAV: { id: View; label: string; title: string; sub: string }[] = [
  { id: 'overview', label: 'Overview', title: 'Production overview', sub: 'Tuesday 28 May · 6 VAT returns due this week · 14 awaiting review' },
  { id: 'board', label: 'Job board', title: 'Workflow board', sub: 'Every client period, stage by stage' },
  { id: 'exceptions', label: 'Exceptions', title: 'Exception inbox', sub: 'What the cell flagged for a human to judge' },
  { id: 'approvals', label: 'Approvals', title: 'Approval queue', sub: 'Nothing is filed without a named approver' },
  { id: 'clients', label: 'Clients', title: 'Client roster', sub: '24 clients · 21 active · 3 onboarding' },
  { id: 'audit', label: 'Audit log', title: 'Audit log', sub: 'Every action, attributable and timestamped' },
  { id: 'health', label: 'Agent health', title: 'Agent health', sub: 'Live status of the production cells' },
  { id: 'settings', label: 'Settings', title: 'Settings', sub: 'Connections, team and plan' }
];

const sevColor: Record<string, string> = {
  high: 'bg-danger/20 text-danger',
  med: 'bg-gold/15 text-gold-300',
  low: 'bg-cream/10 text-cream/60'
};

const toneText: Record<string, string> = {
  gold: 'text-gradient-gold',
  danger: 'text-danger',
  mint: 'text-electric',
  cream: 'text-cream'
};

function Icon({ id, className = 'h-[18px] w-[18px]' }: { id: View; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const paths: Record<View, JSX.Element> = {
    overview: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    board: <><rect x="3" y="4" width="5" height="16" rx="1.5" /><rect x="9.5" y="4" width="5" height="11" rx="1.5" /><rect x="16" y="4" width="5" height="14" rx="1.5" /></>,
    exceptions: <><path d="M12 3 2.5 20h19L12 3Z" /><path d="M12 10v4" /><path d="M12 17.5h.01" /></>,
    approvals: <><path d="m4 12 5 5L20 6" /></>,
    clients: <><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20a5.5 5.5 0 0 1 11 0" /><path d="M16 5.2a3.2 3.2 0 0 1 0 6" /><path d="M17.5 20a5.5 5.5 0 0 0-3-4.9" /></>,
    audit: <><path d="M5 3h9l5 5v13H5Z" /><path d="M14 3v5h5" /><path d="M8.5 13h7M8.5 16.5h5" /></>,
    health: <><path d="M3 12h4l2-5 4 11 2-6h6" /></>,
    settings: <><circle cx="12" cy="12" r="3.2" /><path d="M19.4 12a7.4 7.4 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7.3 7.3 0 0 0-2-1.2L16.6 2h-4l-.4 2.5a7.3 7.3 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5a7.4 7.4 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-1a7.3 7.3 0 0 0 2 1.2l.4 2.5h4l.4-2.5a7.3 7.3 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.06-.4.1-.8.1-1.2Z" /></>
  };
  return <svg viewBox="0 0 24 24" className={className} {...common}>{paths[id]}</svg>;
}

export default function DashboardShell() {
  const [view, setView] = useState<View>('overview');
  const meta = NAV.find((n) => n.id === view)!;
  const reduce = useReducedMotion();

  return (
    <div className="grain flex min-h-screen bg-ink-900 text-cream">
      {/* Sidebar (desktop) */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-cream/10 bg-ink-800/40 p-5 lg:flex">
        <a href="/" className="mb-8 flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-gold-300 to-gold text-ink-900 font-serif text-lg font-semibold">
            i
          </span>
          <span className="font-serif text-[15px] text-cream">{brand.name}</span>
        </a>
        <nav className="flex flex-col gap-1 text-sm">
          {NAV.map((item) => {
            const active = item.id === view;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-left transition ${
                  active
                    ? 'bg-electric/10 text-cream ring-1 ring-electric/20'
                    : 'text-cream/55 hover:bg-cream/5 hover:text-cream'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-electric"
                  />
                )}
                <Icon id={item.id} className={`h-[18px] w-[18px] ${active ? 'text-electric' : 'text-cream/40'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="mt-auto rounded-xl glass-light p-3 text-xs text-cream/60">
          <div className="font-medium text-cream">Ashworth &amp; Co</div>
          <div className="mt-0.5">Practice plan · 4 reviewers</div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex items-center justify-between border-b border-cream/10 px-6 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <a href="/" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-electric to-gold font-serif text-lg font-semibold text-ink-900 lg:hidden">
              i
            </a>
            <div className="min-w-0">
              <h1 className="truncate font-serif text-xl text-cream">{meta.title}</h1>
              <p className="truncate text-xs text-cream/45">{meta.sub}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-electric/15 px-3 py-1.5 text-xs text-electric sm:inline">
              All systems operational
            </span>
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gold-300 to-forest" />
          </div>
        </header>

        {/* Mobile / tablet view switcher */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-cream/10 px-4 py-2.5 lg:hidden">
          {NAV.map((item) => {
            const active = item.id === view;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs transition ${
                  active ? 'bg-electric/15 text-electric ring-1 ring-electric/30' : 'bg-cream/5 text-cream/55'
                }`}
              >
                <Icon id={item.id} className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <main className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={view}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="space-y-6"
          >
            {view === 'overview' && <OverviewPanel />}
            {view === 'board' && <BoardPanel />}
            {view === 'exceptions' && <ExceptionsPanel />}
            {view === 'approvals' && <ApprovalsPanel />}
            {view === 'clients' && <ClientsPanel />}
            {view === 'audit' && <AuditPanel />}
            {view === 'health' && <HealthPanel />}
            {view === 'settings' && <SettingsPanel />}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

/* ----------------------------- Panels ----------------------------- */

function KpiRow() {
  return (
    <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {kpis.map((k) => {
        const up = k.delta.trim().startsWith('+');
        return (
          <div key={k.label} className="bento accent-top p-5">
            <div className="text-xs uppercase tracking-wide text-cream/45">{k.label}</div>
            <div className={`mt-2 font-serif text-4xl ${toneText[k.tone]}`}>{k.value}</div>
            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-cream/50">
              {up && (
                <svg viewBox="0 0 24 24" className="h-3 w-3 text-electric" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              )}
              {k.delta}
            </div>
          </div>
        );
      })}
    </section>
  );
}

function GoalsCard() {
  return (
    <section className="bento bento-spot p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-lg text-cream">Practice goals — Q1</h2>
          <p className="text-xs text-cream/45">Where the firm is against target this quarter.</p>
        </div>
        <span className="hidden rounded-full bg-electric/15 px-3 py-1 text-xs text-electric sm:inline">on track</span>
      </div>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.current / g.target) * 100));
          const bar = g.tone === 'gold' ? 'bg-gold' : 'bg-electric';
          return (
            <div key={g.label}>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-cream/80">{g.label}</span>
                <span className="font-mono text-xs text-cream/50">
                  <span className={g.tone === 'gold' ? 'text-gold-300' : 'text-electric'}>{g.current}</span>
                  {' / '}
                  {g.target}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cream/8">
                <div className={`h-full rounded-full ${bar}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[11px] text-cream/40">{g.note}</span>
                <span className="font-mono text-[11px] text-cream/45">{pct}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function OverviewPanel() {
  return (
    <>
      <KpiRow />
      <GoalsCard />
      <Kanban />

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="bento p-5 xl:col-span-2">
          <h2 className="mb-1 font-serif text-lg text-cream">Approval queue</h2>
          <p className="mb-4 text-xs text-cream/45">Nothing is filed without a named approver. You review, you sign off.</p>
          <ApprovalList />
        </section>
        <section className="bento p-5">
          <h2 className="mb-4 font-serif text-lg text-cream">Agent health</h2>
          <div className="space-y-3">
            {agentHealth.map((a) => (
              <div key={a.name} className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-cream">{a.name}</div>
                  <div className="font-mono text-[11px] text-cream/40">{a.up} uptime</div>
                </div>
                <StatusDot status={a.status} />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="bento p-5">
          <h2 className="mb-4 font-serif text-lg text-cream">Exception inbox</h2>
          <div className="space-y-2.5">
            {exceptions.map((e, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-cream/10 bg-ink-800/60 p-3">
                <span className={`mt-0.5 rounded-md px-2 py-0.5 text-[10px] uppercase ${sevColor[e.sev]}`}>{e.sev}</span>
                <div>
                  <div className="text-sm text-cream">{e.client}</div>
                  <div className="text-xs text-cream/55">{e.issue}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="bento p-5">
          <h2 className="mb-4 font-serif text-lg text-cream">Audit log</h2>
          <AuditList compact />
        </section>
      </div>
    </>
  );
}

function BoardPanel() {
  return (
    <>
      <KpiRow />
      <Kanban />
    </>
  );
}

function ExceptionsPanel() {
  const [filter, setFilter] = useState<'all' | 'high' | 'med' | 'low'>('all');
  const [resolved, setResolved] = useState<Set<number>>(new Set());

  const filters: { id: typeof filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'high', label: 'High' },
    { id: 'med', label: 'Medium' },
    { id: 'low', label: 'Low' }
  ];
  const rows = exceptions
    .map((e, i) => ({ ...e, i }))
    .filter((e) => !resolved.has(e.i) && (filter === 'all' || e.sev === filter));

  return (
    <section className="bento p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-3 py-1.5 text-xs transition ${
                filter === f.id ? 'bg-electric/15 text-electric ring-1 ring-electric/30' : 'bg-cream/5 text-cream/55 hover:text-cream'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-cream/40">{rows.length} open</span>
      </div>

      <div className="space-y-2.5">
        {rows.map((e) => (
          <div key={e.i} className="flex flex-col gap-3 rounded-xl border border-cream/10 bg-ink-800/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className={`mt-0.5 rounded-md px-2 py-0.5 text-[10px] uppercase ${sevColor[e.sev]}`}>{e.sev}</span>
              <div>
                <div className="text-sm font-medium text-cream">{e.client}</div>
                <div className="text-xs text-cream/55">{e.issue}</div>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <button className="rounded-full border border-cream/15 px-3 py-1.5 text-xs text-cream/70 transition hover:bg-cream/5">
                Open pack
              </button>
              <button
                onClick={() => setResolved((p) => new Set(p).add(e.i))}
                className="rounded-full bg-electric px-4 py-1.5 text-xs font-semibold text-ink-900 transition hover:bg-electric-400"
              >
                Resolve
              </button>
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="rounded-xl border border-dashed border-cream/15 p-8 text-center text-sm text-cream/45">
            Nothing here. Inbox zero on this filter.
          </div>
        )}
      </div>
    </section>
  );
}

function ApprovalList() {
  const [approved, setApproved] = useState<Set<string>>(new Set());
  return (
    <div className="space-y-3">
      {approvals.map((a) => {
        const done = approved.has(a.client);
        return (
          <div
            key={a.client}
            className="flex flex-col gap-3 rounded-xl border border-cream/10 bg-ink-800/60 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="text-sm font-medium text-cream">{a.client}</div>
              <div className="text-xs text-cream/55">
                {a.pack} · <span className="text-gold-300">{a.figure}</span>
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-cream/40">{a.age}</div>
            </div>
            {done ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-electric/15 px-3 py-1.5 text-xs text-electric">
                <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                Approved · sent to firm to file
              </span>
            ) : (
              <div className="flex gap-2">
                <button className="rounded-full border border-cream/15 px-3 py-1.5 text-xs text-cream/70 transition hover:bg-cream/5">
                  Review pack
                </button>
                <button
                  onClick={() => setApproved((p) => new Set(p).add(a.client))}
                  className="rounded-full bg-electric px-4 py-1.5 text-xs font-semibold text-ink-900 transition hover:bg-electric-400"
                >
                  Approve
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ApprovalsPanel() {
  return (
    <section className="bento p-5">
      <h2 className="mb-1 font-serif text-lg text-cream">Awaiting your sign-off</h2>
      <p className="mb-4 text-xs text-cream/45">
        We prepare, you approve. Nothing reaches HMRC or a client without a named human approver — every time.
      </p>
      <ApprovalList />
    </section>
  );
}

function ClientsPanel() {
  return (
    <section className="bento overflow-hidden p-0">
      <div className="hidden grid-cols-12 gap-3 border-b border-cream/10 px-5 py-3 text-[11px] uppercase tracking-wide text-cream/40 md:grid">
        <div className="col-span-3">Client</div>
        <div className="col-span-2">Stack</div>
        <div className="col-span-3">Service</div>
        <div className="col-span-1 text-center">Open</div>
        <div className="col-span-3">Last filed</div>
      </div>
      <div className="divide-y divide-cream/8">
        {clients.map((c) => (
          <div key={c.name} className="grid grid-cols-2 gap-2 px-5 py-3.5 text-sm md:grid-cols-12 md:items-center md:gap-3">
            <div className="col-span-2 md:col-span-3">
              <div className="flex items-center gap-2 font-medium text-cream">
                {c.name}
                {c.status === 'Onboarding' && (
                  <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] uppercase text-gold-300">onboarding</span>
                )}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-cream/40 md:hidden">{c.stack} · {c.plan}</div>
            </div>
            <div className="hidden text-cream/65 md:col-span-2 md:block">{c.stack}</div>
            <div className="hidden text-cream/65 md:col-span-3 md:block">{c.plan}</div>
            <div className="hidden text-center md:col-span-1 md:block">
              <span className={c.open > 0 ? 'text-electric' : 'text-cream/35'}>{c.open}</span>
            </div>
            <div className="col-span-2 text-cream/55 md:col-span-3 md:text-cream/65">
              <span className="md:hidden font-mono text-[11px] text-cream/40">last filed: </span>
              {c.lastFiled}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AuditList({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-3">
      {audit.map((a, i) => (
        <div key={i} className={`flex gap-3 ${compact ? 'text-sm' : 'rounded-xl border border-cream/10 bg-ink-800/40 p-3 text-sm'}`}>
          <span className="font-mono text-xs text-cream/40">{a.t}</span>
          <span
            className={`shrink-0 font-medium ${
              a.who === 'Agent' ? 'text-gold-300' : a.who === 'System' ? 'text-cream/50' : 'text-electric'
            }`}
          >
            {a.who}
          </span>
          <span className="text-cream/65">{a.act}</span>
        </div>
      ))}
    </div>
  );
}

function AuditPanel() {
  return (
    <section className="bento p-5">
      <h2 className="mb-1 font-serif text-lg text-cream">Audit log</h2>
      <p className="mb-4 text-xs text-cream/45">Every draft, flag and sign-off — attributable to an agent or a named human, timestamped.</p>
      <AuditList />
    </section>
  );
}

function StatusDot({ status }: { status: string }) {
  const healthy = status === 'Healthy';
  return (
    <span className={`flex items-center gap-1.5 text-xs ${healthy ? 'text-electric' : 'text-gold-300'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${healthy ? 'bg-electric' : 'bg-gold-300'}`} />
      {status}
    </span>
  );
}

function HealthPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {agentHealth.map((a) => (
        <div key={a.name} className="bento p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-cream">{a.name}</h3>
            <StatusDot status={a.status} />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-cream/55">{a.note}</p>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-cream/10 pt-4">
            <div>
              <div className="font-serif text-2xl text-cream">{a.up}</div>
              <div className="text-[11px] uppercase tracking-wide text-cream/40">uptime</div>
            </div>
            <div>
              <div className="font-serif text-2xl text-cream">{a.jobs}</div>
              <div className="text-[11px] uppercase tracking-wide text-cream/40">jobs (mo)</div>
            </div>
            <div>
              <div className="font-serif text-2xl text-cream">{a.latency}</div>
              <div className="text-[11px] uppercase tracking-wide text-cream/40">latency</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SettingsPanel() {
  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <section className="bento p-5 xl:col-span-2">
        <h2 className="mb-1 font-serif text-lg text-cream">Connections</h2>
        <p className="mb-4 text-xs text-cream/45">Read-only links to the stack your team already lives in. We never hold HMRC filing credentials.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {integrations.map((it) => (
            <div key={it.name} className="flex items-center justify-between rounded-xl border border-cream/10 bg-ink-800/60 p-4">
              <div>
                <div className="text-sm font-medium text-cream">{it.name}</div>
                <div className="text-[11px] uppercase tracking-wide text-cream/40">{it.kind}</div>
                <div className="mt-1 text-xs text-cream/55">{it.detail}</div>
              </div>
              <span
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] ${
                  it.tone === 'electric'
                    ? 'bg-electric/15 text-electric'
                    : it.tone === 'gold'
                    ? 'bg-gold/15 text-gold-300'
                    : 'bg-cream/8 text-cream/45'
                }`}
              >
                {it.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-6">
        <section className="bento p-5">
          <h2 className="mb-4 font-serif text-lg text-cream">Practice team</h2>
          <div className="space-y-3">
            {team.map((m) => (
              <div key={m.name} className="flex items-center gap-3">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-xs ${
                    m.tone === 'gold' ? 'bg-gold/15 text-gold-300' : 'bg-electric/15 text-electric'
                  }`}
                >
                  {m.initials}
                </span>
                <div>
                  <div className="text-sm text-cream">{m.name}</div>
                  <div className="text-[11px] text-cream/45">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bento bento-spot p-5">
          <h2 className="font-serif text-lg text-cream">Plan</h2>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="font-serif text-3xl text-cream">£1,500</span>
            <span className="text-xs text-cream/45">/ mo + usage</span>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-cream/65">
            <li className="flex items-start gap-2"><svg viewBox="0 0 24 24" className="mt-1 h-3.5 w-3.5 shrink-0 text-electric" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6" /></svg> 100 jobs / month included</li>
            <li className="flex items-start gap-2"><svg viewBox="0 0 24 24" className="mt-1 h-3.5 w-3.5 shrink-0 text-electric" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6" /></svg> £15 / extra VAT job</li>
            <li className="flex items-start gap-2"><svg viewBox="0 0 24 24" className="mt-1 h-3.5 w-3.5 shrink-0 text-electric" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6" /></svg> Full audit trail + exception inbox</li>
          </ul>
          <a
            href={`mailto:${brand.email}?subject=Plan%20change`}
            className="mt-5 inline-flex w-full justify-center rounded-full glass-light px-4 py-2.5 text-sm text-cream transition hover:border-electric/40"
          >
            Manage plan
          </a>
        </section>
      </div>
    </div>
  );
}
