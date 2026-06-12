'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { POSTS, BLOG_CATEGORIES } from '@/lib/data';
import { readingTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function BlogPage() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return POSTS.filter((p) => {
      const matchCat = cat === 'All' || p.category === cat;
      const matchQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [cat, query]);

  const trending = POSTS.slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="The Meridian journal."
        subtitle="Sharp thinking on growth, design, data and the future of work."
      />

      <section className="container-px py-12">
        {/* controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((c) => (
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
          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles…"
              className="w-full rounded-full border border-ink/15 bg-white py-2.5 pl-11 pr-4 text-sm outline-none focus:border-brand-400"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* articles */}
          <div className="grid gap-6 sm:grid-cols-2">
            {filtered.map((p) => (
              <motion.article
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-soft transition-shadow hover:shadow-lift"
              >
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-brand-500 via-accent-violet to-accent-teal">
                  <div className="mesh-bg absolute inset-0 opacity-40" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink">
                    {p.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted line-clamp-2">{p.excerpt}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-ink-muted">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {readingTime(p.body)} min
                    </span>
                    <span>{new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>
              </motion.article>
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full py-12 text-center text-ink-muted">
                No articles match your search.
              </p>
            )}
          </div>

          {/* sidebar */}
          <aside className="space-y-6">
            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <TrendingUp size={18} className="text-brand-600" /> Trending
              </h3>
              <ul className="mt-4 space-y-4">
                {trending.map((p, i) => (
                  <li key={p.slug} className="flex gap-3">
                    <span className="font-display text-xl font-semibold text-ink/20">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">{p.title}</p>
                      <p className="text-xs text-ink-muted">{p.category}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-white shadow-soft">
              <h3 className="font-display text-lg font-semibold">Get the brief</h3>
              <p className="mt-2 text-sm text-white/70">
                Sharp insights, twice a month. Join 12,000+ operators.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
