'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

const STEPS = ['Basic info', 'Company', 'Project', 'Review'];
const DRAFT_KEY = 'meridian:quote-draft';

type Form = {
  name: string;
  email: string;
  company: string;
  size: string;
  service: string;
  budget: string;
  details: string;
};

const EMPTY: Form = {
  name: '', email: '', company: '', size: '', service: '', budget: '', details: '',
};

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // auto-save draft
  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) setForm(JSON.parse(saved));
  }, []);
  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
  }, [form]);

  const set = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!form.name) e.name = 'Required';
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Valid email required';
    }
    if (step === 1 && !form.company) e.company = 'Required';
    if (step === 2 && !form.service) e.service = 'Select a service';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => validate() && setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    // POST /api/quotes in production
    setSubmitted(true);
    localStorage.removeItem(DRAFT_KEY);
  };

  return (
    <section id="quote" className="container-px py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Request a quote"
          title="Tell us about your project."
          align="center"
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-ink/10 bg-white p-8 shadow-soft">
          {/* progress tracker */}
          <div className="mb-8 flex items-center justify-between">
            {STEPS.map((label, i) => (
              <div key={label} className="flex flex-1 items-center">
                <div className="flex flex-col items-center">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold transition-colors ${
                      i < step
                        ? 'bg-accent-teal text-white'
                        : i === step
                          ? 'bg-brand-600 text-white'
                          : 'bg-canvas-subtle text-ink-muted'
                    }`}
                  >
                    {i < step ? <Check size={16} /> : i + 1}
                  </span>
                  <span className="mt-2 hidden text-[11px] text-ink-muted sm:block">
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="mx-2 h-px flex-1 bg-ink/10">
                    <div
                      className="h-full bg-brand-600 transition-all duration-500"
                      style={{ width: i < step ? '100%' : '0%' }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-teal/10 text-accent-teal">
                  <PartyPopper size={28} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                  Request received!
                </h3>
                <p className="mt-2 text-ink-muted">
                  Thanks {form.name.split(' ')[0]}. Our team will reach out within one
                  business day with next steps.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {step === 0 && (
                  <>
                    <Field label="Full name" error={errors.name}>
                      <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Jane Cooper" />
                    </Field>
                    <Field label="Work email" error={errors.email}>
                      <input className="input" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="jane@company.com" />
                    </Field>
                  </>
                )}
                {step === 1 && (
                  <>
                    <Field label="Company name" error={errors.company}>
                      <input className="input" value={form.company} onChange={(e) => set('company', e.target.value)} placeholder="Acme Inc." />
                    </Field>
                    <Field label="Company size">
                      <select className="input" value={form.size} onChange={(e) => set('size', e.target.value)}>
                        <option value="">Select…</option>
                        <option>1–10</option>
                        <option>11–50</option>
                        <option>51–200</option>
                        <option>200+</option>
                      </select>
                    </Field>
                  </>
                )}
                {step === 2 && (
                  <>
                    <Field label="Service of interest" error={errors.service}>
                      <select className="input" value={form.service} onChange={(e) => set('service', e.target.value)}>
                        <option value="">Select…</option>
                        <option>Growth Strategy</option>
                        <option>Digital Transformation</option>
                        <option>Brand & Experience</option>
                        <option>Data & AI</option>
                        <option>Venture Design</option>
                      </select>
                    </Field>
                    <Field label="Budget range">
                      <select className="input" value={form.budget} onChange={(e) => set('budget', e.target.value)}>
                        <option value="">Select…</option>
                        <option>$25k–$50k</option>
                        <option>$50k–$100k</option>
                        <option>$100k–$250k</option>
                        <option>$250k+</option>
                      </select>
                    </Field>
                    <Field label="Project details">
                      <textarea className="input min-h-[100px] resize-none" value={form.details} onChange={(e) => set('details', e.target.value)} placeholder="What are you trying to achieve?" />
                    </Field>
                  </>
                )}
                {step === 3 && (
                  <div className="space-y-2 rounded-2xl bg-canvas-subtle p-5 text-sm">
                    {Object.entries({
                      Name: form.name, Email: form.email, Company: form.company,
                      Size: form.size, Service: form.service, Budget: form.budget,
                    }).map(([k, v]) => (
                      <div key={k} className="flex justify-between border-b border-ink/5 py-1.5 last:border-0">
                        <span className="text-ink-muted">{k}</span>
                        <span className="font-medium text-ink">{v || '—'}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!submitted && (
            <div className="mt-8 flex items-center justify-between">
              <Button variant="ghost" onClick={back} disabled={step === 0}>
                <ArrowLeft size={16} /> Back
              </Button>
              {step < STEPS.length - 1 ? (
                <Button variant="brand" onClick={next}>
                  Continue <ArrowRight size={16} />
                </Button>
              ) : (
                <Button variant="brand" onClick={submit}>
                  Submit request <Check size={16} />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        :global(.input) {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid hsl(var(--border));
          background: #f4f4f7;
          padding: 0.7rem 1rem;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s;
        }
        :global(.input:focus) {
          border-color: #598dff;
          background: #fff;
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-sm font-medium text-ink">
        {label}
        {error && <span className="text-xs text-accent-rose">{error}</span>}
      </span>
      {children}
    </label>
  );
}
