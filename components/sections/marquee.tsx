'use client';

import { LOGOS } from '@/lib/data';

/** Infinite, pause-on-hover logo marquee. */
export function LogoMarquee() {
  const items = [...LOGOS, ...LOGOS];
  return (
    <section className="border-y border-ink/10 bg-white/40 py-10">
      <p className="container-px mb-7 text-center text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
        Trusted by category leaders worldwide
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-14 group-hover:[animation-play-state:paused]">
          {items.map((name, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2 font-display text-xl font-semibold text-ink/35 transition-colors hover:text-ink"
            >
              <span className="h-2 w-2 rounded-full bg-current opacity-50" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
