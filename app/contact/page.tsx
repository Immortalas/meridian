'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, MessageCircle, Check } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { OFFICES, SITE } from '@/lib/data';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's start a conversation."
        subtitle="Book a consultation or reach out — we reply within one business day."
      />

      <section className="container-px py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* form */}
          <div className="rounded-3xl border border-ink/10 bg-white p-8 shadow-soft">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-teal/10 text-accent-teal">
                  <Check size={28} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                  Message sent!
                </h3>
                <p className="mt-2 text-ink-muted">We'll be in touch shortly.</p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Full name" placeholder="Jane Cooper" required />
                  <Input label="Email" type="email" placeholder="jane@company.com" required />
                </div>
                <Input label="Company" placeholder="Acme Inc." />
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">How can we help?</span>
                  <textarea
                    required
                    placeholder="Tell us about your goal…"
                    className="min-h-[120px] w-full resize-none rounded-xl border border-ink/10 bg-canvas-subtle px-4 py-3 text-sm outline-none focus:border-brand-400"
                  />
                </label>
                <Button type="submit" variant="brand" size="lg" className="w-full">
                  Send message
                </Button>
              </form>
            )}
          </div>

          {/* info */}
          <aside className="space-y-4">
            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
              <h3 className="font-display text-lg font-semibold text-ink">Reach us</h3>
              <div className="mt-4 space-y-3 text-sm">
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-ink-muted hover:text-ink">
                  <Mail size={16} className="text-brand-600" /> {SITE.email}
                </a>
                <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 text-ink-muted hover:text-ink">
                  <Phone size={16} className="text-brand-600" /> {SITE.phone}
                </a>
                <a href="https://wa.me/14155550142" className="flex items-center gap-3 text-ink-muted hover:text-ink">
                  <MessageCircle size={16} className="text-accent-teal" /> WhatsApp us
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
              <h3 className="font-display text-lg font-semibold text-ink">Offices</h3>
              <div className="mt-4 space-y-4">
                {OFFICES.map((o) => (
                  <div key={o.city} className="flex gap-3">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-brand-600" />
                    <div>
                      <p className="text-sm font-medium text-ink">{o.city} <span className="text-xs text-ink-muted">· {o.tz}</span></p>
                      <p className="text-sm text-ink-muted">{o.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* map placeholder */}
            <div className="relative h-44 overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-br from-brand-100 to-canvas-subtle shadow-soft">
              <div className="mesh-bg absolute inset-0 opacity-50" />
              <div className="absolute inset-0 grid place-items-center text-sm text-ink-muted">
                Google Maps embed
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input
        {...props}
        className="w-full rounded-xl border border-ink/10 bg-canvas-subtle px-4 py-2.5 text-sm outline-none focus:border-brand-400"
      />
    </label>
  );
}
