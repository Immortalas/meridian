import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal, RevealGroup } from '@/components/ui/reveal';
import { Team } from '@/components/sections/team';
import { CtaBanner } from '@/components/sections/cta-banner';
import { VALUES, TIMELINE, AWARDS, LOGOS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About',
  description: 'Our story, mission, values and the senior team behind Meridian.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A senior team obsessed with outcomes."
        subtitle="Since 2016 we've helped ambitious companies turn bold ideas into measurable growth."
      />

      {/* story + mission */}
      <section className="container-px py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal className="rounded-3xl border border-ink/10 bg-white p-8 shadow-soft">
            <h2 className="font-display text-2xl font-semibold text-ink">Our story</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meridian began with a simple conviction: that strategy without craft is
              just opinion, and craft without strategy is just decoration. We set out to
              build a consultancy where senior operators, designers and engineers work
              shoulder-to-shoulder with clients — no junior hand-offs, no filler.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-ink/10 bg-ink p-8 text-white shadow-soft">
            <h2 className="font-display text-2xl font-semibold">Mission &amp; vision</h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Our mission is to help great companies move faster and grow with
              confidence. Our vision is a world where the gap between ambition and
              execution disappears — where the best ideas reliably become reality.
            </p>
          </Reveal>
        </div>
      </section>

      {/* values */}
      <section className="container-px py-16">
        <SectionHeading eyebrow="Core values" title="The principles we hire and operate by." align="center" />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v) => (
            <Reveal key={v.title} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
              <h3 className="font-display text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{v.body}</p>
            </Reveal>
          ))}
        </RevealGroup>
      </section>

      {/* timeline */}
      <section className="container-px py-16">
        <SectionHeading eyebrow="Our journey" title="A decade of compounding." align="center" />
        <div className="mx-auto mt-12 max-w-3xl space-y-6">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05} className="flex gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
              <span className="font-display text-2xl font-semibold text-gradient">{t.year}</span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{t.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* awards */}
      <section className="container-px py-16">
        <SectionHeading eyebrow="Recognition" title="Awards & certifications." align="center" />
        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AWARDS.map((a) => (
            <Reveal key={a} className="rounded-2xl border border-ink/10 bg-white p-5 text-center text-sm font-medium text-ink shadow-soft">
              {a}
            </Reveal>
          ))}
        </RevealGroup>
      </section>

      {/* leadership */}
      <Team />

      {/* client logos */}
      <section className="container-px py-12">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          Trusted by
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-5">
          {LOGOS.slice(0, 10).map((l) => (
            <span key={l} className="text-center font-display text-lg font-semibold text-ink/30">
              {l}
            </span>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
