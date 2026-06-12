'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { PROCESS } from '@/lib/data';

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 60%'],
  });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="container-px py-24">
      <SectionHeading
        eyebrow="How we work"
        title="A clear path from idea to impact."
        align="center"
      />

      <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
        {/* progress line */}
        <div className="absolute left-[27px] top-2 h-full w-px bg-ink/10 md:left-1/2 md:-translate-x-1/2">
          <motion.div
            style={{ height }}
            className="w-full bg-gradient-to-b from-brand-500 via-accent-violet to-accent-teal"
          />
        </div>

        <div className="space-y-12">
          {PROCESS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex items-start gap-6 md:w-1/2 ${
                i % 2 === 0
                  ? 'md:ml-auto md:flex-row md:pl-12'
                  : 'md:mr-auto md:flex-row-reverse md:pr-12 md:text-right'
              }`}
            >
              <span
                className={`absolute z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink font-display text-lg font-semibold text-white shadow-lift ${
                  i % 2 === 0
                    ? 'left-0 md:-left-7'
                    : 'left-0 md:-right-7 md:left-auto'
                }`}
              >
                {i + 1}
              </span>
              <div className="ml-20 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:ml-0 md:flex-1">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
