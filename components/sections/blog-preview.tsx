'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { POSTS } from '@/lib/data';
import { readingTime } from '@/lib/utils';

export function BlogPreview() {
  const featured = POSTS.find((p) => p.featured) ?? POSTS[0];
  const rest = POSTS.filter((p) => p.slug !== featured.slug).slice(0, 3);

  return (
    <section className="container-px py-24">
      <div className="flex items-end justify-between">
        <SectionHeading eyebrow="Insights" title="Ideas worth your time." />
        <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
          <Link href="/blog">
            All articles <ArrowRight size={15} />
          </Link>
        </Button>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {/* featured */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-soft transition-shadow hover:shadow-lift"
        >
          <div className="relative h-64 overflow-hidden bg-gradient-to-br from-brand-500 via-accent-violet to-accent-teal">
            <div className="mesh-bg absolute inset-0 opacity-40" />
            <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink">
              Featured · {featured.category}
            </span>
          </div>
          <div className="p-7">
            <h3 className="font-display text-2xl font-semibold text-ink">
              {featured.title}
            </h3>
            <p className="mt-2 text-ink-muted">{featured.excerpt}</p>
            <div className="mt-5 flex items-center gap-4 text-xs text-ink-muted">
              <span className="flex items-center gap-1">
                <Clock size={13} /> {readingTime(featured.body)} min read
              </span>
              <span>
                {new Date(featured.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>
        </motion.article>

        {/* list */}
        <div className="flex flex-col gap-4">
          {rest.map((p) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ x: 4 }}
              className="group flex gap-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-soft transition-shadow hover:shadow-lift"
            >
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-canvas-subtle font-display text-lg font-semibold text-brand-700">
                {p.category[0]}
              </div>
              <div>
                <span className="text-xs font-medium text-brand-700">{p.category}</span>
                <h4 className="mt-1 font-display text-lg font-semibold text-ink">
                  {p.title}
                </h4>
                <p className="mt-1 text-sm text-ink-muted line-clamp-1">{p.excerpt}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs text-ink-muted">
                  <Clock size={12} /> {readingTime(p.body)} min
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
