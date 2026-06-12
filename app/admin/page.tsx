'use client';

import { useState } from 'react';
import {
  Area, AreaChart, Bar, BarChart, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis,
} from 'recharts';
import {
  BarChart3, Users, Briefcase, FileText, MessageSquare,
  Settings, LayoutDashboard, TrendingUp, DollarSign, Target,
} from 'lucide-react';
import { Counter } from '@/components/ui/counter';
import { cn } from '@/lib/utils';

const NAV = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Users, label: 'Users' },
  { icon: Briefcase, label: 'Services' },
  { icon: FileText, label: 'Leads' },
  { icon: MessageSquare, label: 'Testimonials' },
  { icon: Target, label: 'Consultations' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Settings, label: 'Settings' },
];

const funnel = [
  { stage: 'Visitors', v: 100 }, { stage: 'Leads', v: 64 },
  { stage: 'Qualified', v: 38 }, { stage: 'Proposals', v: 21 }, { stage: 'Won', v: 12 },
];
const revenue = [
  { m: 'Jan', v: 220 }, { m: 'Feb', v: 280 }, { m: 'Mar', v: 260 },
  { m: 'Apr', v: 340 }, { m: 'May', v: 410 }, { m: 'Jun', v: 480 },
];
const traffic = [
  { name: 'Organic', v: 42, c: '#3361ff' },
  { name: 'Referral', v: 28, c: '#7c5cff' },
  { name: 'Direct', v: 18, c: '#12b6a8' },
  { name: 'Paid', v: 12, c: '#ff9d42' },
];
const leads = [
  { name: 'Acme Inc.', service: 'Growth Strategy', value: '$120k', status: 'Qualified', owner: 'Marcus' },
  { name: 'Globex', service: 'Data & AI', value: '$85k', status: 'New', owner: 'Lena' },
  { name: 'Initech', service: 'Brand', value: '$60k', status: 'Proposal', owner: 'Priya' },
  { name: 'Umbrella', service: 'Digital', value: '$210k', status: 'Won', owner: 'Diego' },
  { name: 'Soylent', service: 'Venture', value: '$95k', status: 'New', owner: 'Ava' },
];

const STATUS_COLOR: Record<string, string> = {
  New: 'bg-brand-100 text-brand-700',
  Qualified: 'bg-accent-violet/15 text-accent-violet',
  Proposal: 'bg-accent-amber/15 text-accent-amber',
  Won: 'bg-accent-teal/15 text-accent-teal',
};

export default function AdminPage() {
  const [active, setActive] = useState('Dashboard');

  return (
    <div className="flex min-h-screen pt-20">
      {/* sidebar */}
      <aside className="sticky top-20 hidden h-[calc(100vh-5rem)] w-60 shrink-0 border-r border-ink/10 bg-white p-4 lg:block">
        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Admin CRM
        </p>
        <nav className="mt-2 space-y-1">
          {NAV.map((item) => (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                active === item.label
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:bg-canvas-subtle hover:text-ink',
              )}
            >
              <item.icon size={17} /> {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-6 rounded-2xl bg-gradient-to-br from-brand-600 to-accent-violet p-4 text-white">
          <p className="text-xs text-white/80">Role</p>
          <p className="font-semibold">Admin</p>
          <p className="mt-2 text-xs text-white/70">Full access · 3 managers · 8 consultants</p>
        </div>
      </aside>

      {/* main */}
      <div className="flex-1 p-6 lg:p-8">
        <h1 className="font-display text-3xl font-semibold text-ink">{active}</h1>
        <p className="mt-1 text-ink-muted">Enterprise overview · live data</p>

        {/* KPIs */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: DollarSign, label: 'Revenue (MTD)', value: 480, prefix: '$', suffix: 'k', tone: 'text-accent-teal' },
            { icon: Users, label: 'Total leads', value: 1284, tone: 'text-brand-600' },
            { icon: Target, label: 'Conversion', value: 12.4, suffix: '%', decimals: 1, tone: 'text-accent-violet' },
            { icon: TrendingUp, label: 'Pipeline', value: 2.1, prefix: '$', suffix: 'M', decimals: 1, tone: 'text-accent-amber' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
              <s.icon size={20} className={s.tone} />
              <p className="mt-4 font-display text-3xl font-semibold text-ink">
                <Counter to={s.value} prefix={s.prefix ?? ''} suffix={s.suffix ?? ''} decimals={s.decimals ?? 0} />
              </p>
              <p className="text-sm text-ink-muted">{s.label}</p>
            </div>
          ))}
        </div>

        {/* charts */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft lg:col-span-2">
            <h2 className="font-display text-lg font-semibold text-ink">Revenue trend</h2>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenue}>
                  <defs>
                    <linearGradient id="arev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#12b6a8" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#12b6a8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="m" axisLine={false} tickLine={false} fontSize={12} stroke="#9ca3af" />
                  <Tooltip />
                  <Area type="monotone" dataKey="v" stroke="#12b6a8" strokeWidth={2.5} fill="url(#arev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
            <h2 className="font-display text-lg font-semibold text-ink">Traffic sources</h2>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={traffic} dataKey="v" innerRadius={45} outerRadius={75} paddingAngle={3}>
                    {traffic.map((t) => (
                      <Cell key={t.name} fill={t.c} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
              {traffic.map((t) => (
                <span key={t.name} className="flex items-center gap-1.5 text-ink-muted">
                  <span className="h-2 w-2 rounded-full" style={{ background: t.c }} /> {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* funnel + leads */}
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.6fr]">
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
            <h2 className="font-display text-lg font-semibold text-ink">Lead funnel</h2>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnel} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <Tooltip />
                  <Bar dataKey="v" fill="#3361ff" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-soft">
            <div className="flex items-center justify-between border-b border-ink/10 p-6">
              <h2 className="font-display text-lg font-semibold text-ink">Recent leads</h2>
              <span className="text-xs text-ink-muted">{leads.length} active</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-canvas-subtle text-left text-xs uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="px-6 py-3 font-medium">Company</th>
                    <th className="px-6 py-3 font-medium">Service</th>
                    <th className="px-6 py-3 font-medium">Value</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Owner</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((l) => (
                    <tr key={l.name} className="border-t border-ink/5 hover:bg-canvas-subtle/50">
                      <td className="px-6 py-3 font-medium text-ink">{l.name}</td>
                      <td className="px-6 py-3 text-ink-muted">{l.service}</td>
                      <td className="px-6 py-3 font-medium text-ink">{l.value}</td>
                      <td className="px-6 py-3">
                        <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', STATUS_COLOR[l.status])}>
                          {l.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-ink-muted">{l.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
