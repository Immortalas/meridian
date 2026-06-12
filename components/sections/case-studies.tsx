'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { BeforeAfter } from '@/components/ui/before-after';
import { CASE_STUDIES } from '@/lib/data';
import { cn } from '@/lib/utils';

const CATS = ['All', 'Fintech', 'Healthcare', 'SaaS'];

export function CaseStudies() {
  const [cat, setCat] = useState('All');
  const items =
    cat === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.industry === cat);

  return (
    <section className="container-px py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Proof"
          title="Results we're proud to show."
        />
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-all',
                cat === c
                  ? 'border-ink bg-ink text-white'
                  : 'border-ink/15 text-ink-muted hover:border-ink/30 hover:text-ink',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-12 grid gap-6 lg:grid-cols-3">
        {items.map((c) => (
          <motion.article
            layout
            key={c.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-soft transition-shadow hover:shadow-lift"
          >
            <BeforeAfter before={c.before} after={c.after} />
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <span className="rounded-full bg-canvas-subtle px-2.5 py-0.5">
                  {c.industry}
                </span>
                <span>{c.client}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{c.summary}</p>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-ink/10 pt-4">
                {c.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-lg font-semibold text-brand-700">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-ink-muted">{m.label}</p>
                  </div>
                ))}
              </div>
              <Link
                href={`/case-studies`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-brand-700"
              >
                Read case study
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-12 text-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/case-studies">View all case studies</Link>
        </Button>
      </div>
    </section>
  );
}
