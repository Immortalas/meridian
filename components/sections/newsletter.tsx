'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus('error');
      return;
    }
    // POST /api/newsletter in production
    setStatus('success');
    confetti({
      particleCount: 120,
      spread: 75,
      origin: { y: 0.7 },
      colors: ['#3361ff', '#7c5cff', '#12b6a8', '#ff9d42'],
    });
  };

  return (
    <section id="newsletter" className="container-px py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-14 text-center text-white shadow-lift sm:px-16"
      >
        <div className="mesh-bg absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The Meridian Brief
          </h2>
          <p className="mt-3 text-white/70">
            Sharp, infrequent insights on growth, design and AI. Join 12,000+
            operators. No fluff, unsubscribe anytime.
          </p>

          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-accent-teal/20 px-5 py-3 text-accent-teal"
            >
              <Check size={18} /> You're in! Check your inbox to confirm.
            </motion.div>
          ) : (
            <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus('idle');
                }}
                type="email"
                placeholder="you@company.com"
                className={`flex-1 rounded-full border bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/40 outline-none backdrop-blur transition-colors focus:bg-white/15 ${
                  status === 'error' ? 'border-accent-rose' : 'border-white/15'
                }`}
              />
              <Button type="submit" variant="brand" size="lg">
                Subscribe <Send size={16} />
              </Button>
            </form>
          )}
          {status === 'error' && (
            <p className="mt-3 text-sm text-accent-rose">
              Please enter a valid email address.
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
