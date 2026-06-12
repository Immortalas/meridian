'use client';

import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { RevealGroup } from '@/components/ui/reveal';
import { scaleIn } from '@/lib/motion';
import { BENTO } from '@/lib/data';
import { cn } from '@/lib/utils';

function Icon({ name, ...props }: { name: string } & Icons.LucideProps) {
  const C = (Icons as any)[name] ?? Icons.Sparkles;
  return <C {...props} />;
}

export function Bento() {
  return (
    <section className="container-px py-24">
      <SectionHeading
        eyebrow="Why choose us"
        title="Six reasons leaders pick Meridian."
        align="center"
      />
      <RevealGroup
        stagger={0.07}
        className="mt-14 grid auto-rows-[minmax(160px,auto)] grid-cols-1 gap-5 md:grid-cols-4"
      >
        {BENTO.map((item) => (
          <motion.div
            key={item.title}
            variants={scaleIn}
            whileHover={{ y: -4 }}
            className={cn(
              'card-glow group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-white p-7 shadow-soft transition-shadow',
              item.span,
            )}
          >
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-brand-500/10 to-accent-violet/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden
            />
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-canvas-subtle text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
              <Icon name={item.icon} size={20} />
            </span>
            <div className="mt-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </div>
          </motion.div>
        ))}
      </RevealGroup>
    </section>
  );
}
