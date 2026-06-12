'use client';

import { motion } from 'framer-motion';
import { Reveal, RevealGroup, TextReveal } from '@/components/ui/reveal';
import { Counter } from '@/components/ui/counter';
import { fadeUp } from '@/lib/motion';
import { STATS } from '@/lib/data';

export function AboutStats() {
  return (
    <section className="container-px py-24">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* visual side with parallax shapes */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-br from-brand-50 via-white to-canvas-subtle shadow-soft">
            <div className="mesh-bg absolute inset-0 opacity-60" />
            <motion.div
              animate={{ y: [0, -18, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 7, repeat: Infinity }}
              className="absolute left-8 top-10 h-28 w-28 rounded-3xl bg-white/80 shadow-lift backdrop-blur"
            />
            <motion.div
              animate={{ y: [0, 16, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 8, repeat: Infinity, delay: 1 }}
              className="absolute bottom-12 right-10 h-36 w-36 rounded-full bg-gradient-to-br from-brand-500 to-accent-violet opacity-90 shadow-glow"
            />
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
              className="absolute right-12 top-16 h-20 w-20 rounded-2xl bg-accent-teal/80 shadow-lift"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white/80 p-5 shadow-lift backdrop-blur">
              <p className="font-display text-lg font-semibold text-ink">
                Senior teams. Real outcomes.
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                A decade of compounding results for ambitious companies.
              </p>
            </div>
          </div>
        </Reveal>

        {/* content side */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3 py-1 text-xs font-medium uppercase tracking-widest text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              About Meridian
            </span>
          </Reveal>
          <TextReveal
            text="We partner with leaders to build what's next."
            className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              Since 2016 we've combined sharp strategy with world-class craft —
              design, engineering and AI — to help companies move faster and grow
              with confidence. No junior hand-offs. No filler. Just senior people
              doing exceptional work.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid grid-cols-2 gap-6">
            {STATS.map((s) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft"
              >
                <p className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
