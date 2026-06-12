'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Upload, Check } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { JOBS } from '@/lib/data';
import { cn } from '@/lib/utils';

const FILTERS = ['All', 'Full-time', 'Internship'];

export default function CareersPage() {
  const [filter, setFilter] = useState('All');
  const [applied, setApplied] = useState(false);
  const jobs = filter === 'All' ? JOBS : JOBS.filter((j) => j.type === filter);

  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Do the best work of your life."
        subtitle="Join a senior team that values craft, ownership and outcomes."
      />

      <section className="container-px py-12">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="mb-6 flex gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-sm font-medium transition-all',
                    filter === f
                      ? 'border-ink bg-ink text-white'
                      : 'border-ink/15 text-ink-muted hover:border-ink/30',
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {jobs.map((j, i) => (
                <motion.div
                  key={j.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{j.title}</h3>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-ink-muted">
                      <span className="flex items-center gap-1"><Briefcase size={12} /> {j.dept}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {j.location}</span>
                      <span className="rounded-full bg-canvas-subtle px-2 py-0.5">{j.type}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Apply</Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* resume upload */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-3xl border border-ink/10 bg-white p-7 shadow-soft">
              <h3 className="font-display text-xl font-semibold text-ink">
                Don't see a fit?
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Send us your resume — we're always meeting exceptional people.
              </p>
              {applied ? (
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent-teal/10 px-4 py-2 text-sm text-accent-teal">
                  <Check size={16} /> Application received!
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setApplied(true);
                  }}
                  className="mt-5 space-y-3"
                >
                  <input className="w-full rounded-xl border border-ink/10 bg-canvas-subtle px-4 py-2.5 text-sm outline-none focus:border-brand-400" placeholder="Full name" required />
                  <input type="email" className="w-full rounded-xl border border-ink/10 bg-canvas-subtle px-4 py-2.5 text-sm outline-none focus:border-brand-400" placeholder="Email" required />
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-ink/20 bg-canvas-subtle px-4 py-6 text-sm text-ink-muted hover:border-brand-400">
                    <Upload size={16} /> Upload resume (PDF)
                    <input type="file" accept=".pdf" className="hidden" />
                  </label>
                  <Button type="submit" variant="brand" className="w-full">Submit application</Button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
