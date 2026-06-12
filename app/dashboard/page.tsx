'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import { motion } from 'framer-motion';
import {
  Activity,
  Bell,
  CalendarCheck,
  FileText,
  TrendingUp,
  User,
} from 'lucide-react';
import { Counter } from '@/components/ui/counter';

const revenue = [
  { m: 'Jan', v: 32 }, { m: 'Feb', v: 41 }, { m: 'Mar', v: 38 },
  { m: 'Apr', v: 55 }, { m: 'May', v: 62 }, { m: 'Jun', v: 78 },
];
const activity = [
  { d: 'Mon', v: 12 }, { d: 'Tue', v: 19 }, { d: 'Wed', v: 9 },
  { d: 'Thu', v: 22 }, { d: 'Fri', v: 17 }, { d: 'Sat', v: 6 }, { d: 'Sun', v: 4 },
];

const STATS = [
  { icon: CalendarCheck, label: 'Consultations', value: 8, tone: 'text-brand-600' },
  { icon: FileText, label: 'Quote requests', value: 3, tone: 'text-accent-violet' },
  { icon: Activity, label: 'Active projects', value: 2, tone: 'text-accent-teal' },
  { icon: TrendingUp, label: 'Engagement score', value: 92, suffix: '%', tone: 'text-accent-amber' },
];

const TIMELINE = [
  { title: 'Consultation confirmed', time: '2 hours ago', desc: 'Growth Strategy · June 14, 2pm' },
  { title: 'Quote request submitted', time: 'Yesterday', desc: 'Digital Transformation' },
  { title: 'New message from Ava Chen', time: '2 days ago', desc: 'Re: Kickoff agenda' },
  { title: 'Welcome to Meridian', time: '5 days ago', desc: 'Account created' },
];

export default function DashboardPage() {
  return (
    <div className="container-px pt-32 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Welcome back, Jane</h1>
          <p className="mt-1 text-ink-muted">Here's what's happening with your engagements.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white shadow-soft">
            <Bell size={18} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent-rose" />
          </button>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-violet font-semibold text-white">
            JC
          </span>
        </div>
      </div>

      {/* stat cards */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft"
          >
            <s.icon size={20} className={s.tone} />
            <p className="mt-4 font-display text-3xl font-semibold text-ink">
              <Counter to={s.value} suffix={s.suffix ?? ''} />
            </p>
            <p className="text-sm text-ink-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* charts */}
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-ink">Engagement value</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3361ff" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#3361ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" axisLine={false} tickLine={false} fontSize={12} stroke="#9ca3af" />
                <Tooltip />
                <Area type="monotone" dataKey="v" stroke="#3361ff" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-ink">Weekly activity</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activity}>
                <XAxis dataKey="d" axisLine={false} tickLine={false} fontSize={12} stroke="#9ca3af" />
                <Tooltip />
                <Bar dataKey="v" fill="#7c5cff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* timeline + profile */}
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-ink">Activity timeline</h2>
          <ol className="mt-5 space-y-5">
            {TIMELINE.map((t, i) => (
              <li key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="h-3 w-3 rounded-full bg-brand-600" />
                  {i < TIMELINE.length - 1 && <span className="mt-1 w-px flex-1 bg-ink/10" />}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-medium text-ink">{t.title}</p>
                  <p className="text-sm text-ink-muted">{t.desc}</p>
                  <p className="mt-0.5 text-xs text-ink-muted/70">{t.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-ink">Profile</h2>
          <div className="mt-5 flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-violet text-lg font-semibold text-white">
              JC
            </span>
            <div>
              <p className="font-medium text-ink">Jane Cooper</p>
              <p className="text-sm text-ink-muted">jane@acme.com</p>
            </div>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            {['Edit profile', 'Notification settings', 'Billing', 'Security'].map((item) => (
              <button key={item} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-ink-muted hover:bg-canvas-subtle hover:text-ink">
                <User size={15} /> {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
