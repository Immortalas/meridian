'use client';

import { Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { TESTIMONIALS } from '@/lib/data';

export function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by the leaders we serve."
          align="center"
        />
      </div>

      <div className="group relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <figure
              key={i}
              className="flex w-[360px] shrink-0 flex-col justify-between rounded-3xl border border-ink/10 bg-white p-7 shadow-soft"
            >
              <div className="flex gap-0.5 text-accent-amber">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} size={16} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-violet text-sm font-semibold text-white">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.title}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
