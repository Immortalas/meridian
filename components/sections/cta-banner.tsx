'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Magnetic } from '@/components/ui/magnetic';

export function CtaBanner() {
  return (
    <section className="container-px py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-br from-brand-600 via-brand-700 to-accent-violet px-8 py-16 text-center text-white shadow-glow sm:px-16"
      >
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-2 w-2 rounded-full bg-white/30"
              style={{ left: `${(i * 41) % 100}%`, top: `${(i * 67) % 100}%` }}
              animate={{ y: [0, -24, 0], opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </div>
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
            Ready to build what's next?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/80">
            Book a free 30-minute strategy session. We'll map the highest-leverage
            opportunity for your business.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Magnetic strength={0.3}>
              <Button asChild size="lg" className="bg-white text-ink hover:bg-white/90">
                <Link href="/contact">
                  Book a consultation <ArrowRight size={18} />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild variant="outline" size="lg" className="border-white/30 bg-transparent text-white hover:bg-white/10">
              <Link href="/case-studies">See our work</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
