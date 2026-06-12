import { TextReveal, Reveal } from '@/components/ui/reveal';

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-36">
      <div className="mesh-bg absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="container-px">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3 py-1 text-xs font-medium uppercase tracking-widest text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            {eyebrow}
          </span>
        </Reveal>
        <TextReveal
          text={title}
          as="h1"
          className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink text-balance sm:text-5xl md:text-6xl"
        />
        {subtitle && (
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-lg text-ink-muted">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
