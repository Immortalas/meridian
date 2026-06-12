import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import { CtaBanner } from '@/components/sections/cta-banner';
import { SERVICES } from '@/lib/data';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: 'Service' };
  return { title: service.title, description: service.overview };
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader eyebrow="Service" title={service.title} subtitle={service.tagline} />

      <section className="container-px py-12">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-12">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-ink">Overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">{service.overview}</p>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-ink">Benefits</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 rounded-xl border border-ink/10 bg-white p-4 text-sm text-ink shadow-soft">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent-teal" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-ink">Our process</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {service.process.map((p, i) => (
                  <div key={p.step} className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
                    <span className="font-display text-sm font-semibold text-brand-700">
                      Step {i + 1}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-ink">{p.step}</h3>
                    <p className="mt-1 text-sm text-ink-muted">{p.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-ink">FAQs</h2>
              <div className="mt-4 space-y-3">
                {service.faqs.map((f) => (
                  <details key={f.q} className="group rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
                    <summary className="cursor-pointer list-none font-medium text-ink">{f.q}</summary>
                    <p className="mt-2 text-sm text-ink-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>

          {/* sticky CTA */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-3xl border border-ink/10 bg-ink p-8 text-white shadow-lift">
              <h3 className="font-display text-xl font-semibold">Ready to start?</h3>
              <p className="mt-2 text-sm text-white/70">
                Book a free strategy session and we'll scope the right path for {service.title.toLowerCase()}.
              </p>
              <Button asChild variant="brand" className="mt-6 w-full">
                <Link href="/contact">Book a consultation</Link>
              </Button>
              <Button asChild variant="outline" className="mt-3 w-full border-white/20 bg-transparent text-white hover:bg-white/10">
                <Link href="/services">All services</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
