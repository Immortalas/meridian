import type { Metadata } from 'next';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Reveal, RevealGroup } from '@/components/ui/reveal';
import { CtaBanner } from '@/components/sections/cta-banner';
import { SERVICES } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Premium consulting capabilities across strategy, design, engineering and AI.',
};

function Icon({ name }: { name: string }) {
  const C = (Icons as any)[name] ?? Icons.Sparkles;
  return <C size={22} />;
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Capabilities that compound."
        subtitle="Six core practices, engaged individually or together as one senior team."
      />
      <section className="container-px py-12">
        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Reveal key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group block h-full rounded-3xl border border-ink/10 bg-white p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-violet text-white shadow-glow">
                  <Icon name={s.icon} />
                </span>
                <h2 className="mt-5 font-display text-2xl font-semibold text-ink">{s.title}</h2>
                <p className="mt-2 text-ink-muted">{s.overview}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700">
                  Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </RevealGroup>
      </section>
      <CtaBanner />
    </>
  );
}
