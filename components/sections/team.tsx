'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Twitter, X } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { RevealGroup } from '@/components/ui/reveal';
import { fadeUp } from '@/lib/motion';
import { TEAM } from '@/lib/data';

type Member = (typeof TEAM)[number];

const GRADIENTS = [
  'from-brand-400 to-accent-violet',
  'from-accent-teal to-brand-500',
  'from-accent-rose to-accent-amber',
  'from-accent-violet to-brand-600',
  'from-brand-500 to-accent-teal',
  'from-accent-amber to-accent-rose',
];

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('');
}

export function Team() {
  const [active, setActive] = useState<Member | null>(null);

  return (
    <section className="container-px py-24">
      <SectionHeading
        eyebrow="Our people"
        title="Senior operators, not slideware."
        align="center"
      />

      <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((m, i) => (
          <motion.button
            key={m.name}
            variants={fadeUp}
            onClick={() => setActive(m)}
            whileHover={{ y: -6 }}
            className="group overflow-hidden rounded-3xl border border-ink/10 bg-white text-left shadow-soft transition-shadow hover:shadow-lift"
            data-cursor="hover"
          >
            <div
              className={`relative h-52 overflow-hidden bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]}`}
            >
              <span className="absolute inset-0 grid place-items-center font-display text-5xl font-semibold text-white/90 transition-transform duration-500 group-hover:scale-110">
                {initials(m.name)}
              </span>
              <div className="absolute inset-x-0 bottom-0 flex translate-y-full gap-2 bg-gradient-to-t from-black/40 to-transparent p-4 transition-transform duration-300 group-hover:translate-y-0">
                {[Linkedin, Twitter].map((Icon, k) => (
                  <span
                    key={k}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink"
                  >
                    <Icon size={16} />
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold text-ink">
                {m.name}
              </h3>
              <p className="text-sm text-ink-muted">{m.role}</p>
            </div>
          </motion.button>
        ))}
      </RevealGroup>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setActive(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-lift"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/80 text-ink"
              >
                <X size={18} />
              </button>
              <div className={`grid h-40 place-items-center bg-gradient-to-br ${GRADIENTS[TEAM.indexOf(active) % GRADIENTS.length]} font-display text-4xl font-semibold text-white`}>
                {initials(active.name)}
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-ink">{active.name}</h3>
                <p className="text-ink-muted">{active.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {active.name} leads {active.dept.toLowerCase()} at Meridian, bringing
                  deep, hands-on expertise across {active.skills.join(' and ')}. Trusted
                  by founders and boards to turn complexity into clarity.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {active.skills.map((s) => (
                    <span key={s} className="rounded-full bg-canvas-subtle px-3 py-1 text-xs font-medium text-ink">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
