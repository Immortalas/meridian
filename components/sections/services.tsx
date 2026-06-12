'use client';

import { useState } from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Check } from 'lucide-react';
import { TiltCard } from '@/components/ui/tilt-card';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { RevealGroup } from '@/components/ui/reveal';
import { fadeUp } from '@/lib/motion';
import { SERVICES, type Service } from '@/lib/data';

function Icon({ name, ...props }: { name: string } & Icons.LucideProps) {
  const C = (Icons as any)[name] ?? Icons.Sparkles;
  return <C {...props} />;
}

export function Services() {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <section id="services" className="container-px py-24">
      <SectionHeading
        eyebrow="What we do"
        title="Premium capabilities, end to end."
        subtitle="Six core practices that combine into one senior team — engaged together to move your most important metrics."
        align="center"
      />

      <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <motion.div key={s.slug} variants={fadeUp}>
            <button
              onClick={() => setActive(s)}
              className="block w-full text-left"
              data-cursor="hover"
            >
              <TiltCard className="h-full p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-violet text-white shadow-glow">
                  <Icon name={s.icon} size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{s.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted line-clamp-2">
                  {s.overview}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700">
                  Explore service
                  <ArrowRight size={15} />
                </span>
              </TiltCard>
            </button>
          </motion.div>
        ))}
      </RevealGroup>

      <ServiceModal service={active} onClose={() => setActive(null)} />
    </section>
  );
}

function ServiceModal({
  service,
  onClose,
}: {
  service: Service | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {service && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-8 shadow-lift"
          >
            <button
              onClick={onClose}
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-canvas-subtle text-ink-muted hover:bg-ink/10"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-violet text-white shadow-glow">
              <Icon name={service.icon} size={22} />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
              {service.title}
            </h3>
            <p className="mt-2 text-ink-muted">{service.overview}</p>

            <h4 className="mt-6 text-sm font-semibold text-ink">Benefits</h4>
            <ul className="mt-3 grid gap-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-ink-muted">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent-teal" />
                  {b}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold text-ink">Our process</h4>
            <ol className="mt-3 grid gap-3">
              {service.process.map((p, i) => (
                <li key={p.step} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">{p.step}</p>
                    <p className="text-sm text-ink-muted">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex gap-3">
              <Button asChild variant="brand" className="flex-1">
                <Link href="/contact">Book a consultation</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={`/services/${service.slug}`}>Full details</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
