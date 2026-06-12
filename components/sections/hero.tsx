'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, TrendingUp, Users, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Magnetic } from '@/components/ui/magnetic';
import { staggerContainer, wordReveal, fadeUp, EASE_PREMIUM } from '@/lib/motion';

const HEADLINE = ['Transforming', 'businesses', 'through', 'bold', 'innovation.'];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-16"
    >
      {/* animated gradient mesh + particles */}
      <div className="mesh-bg absolute inset-0 -z-10" aria-hidden />
      <FloatingParticles />

      <motion.div
        style={{ y, opacity }}
        className="container-px grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]"
      >
        {/* left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-ink-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-teal" />
            </span>
            Now booking Q3 2026 engagements
          </motion.div>

          <motion.h1
            variants={staggerContainer(0.09, 0.3)}
            initial="hidden"
            animate="show"
            className="mt-6 font-display text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-tight text-ink"
          >
            {HEADLINE.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  variants={wordReveal}
                  className={`inline-block ${i >= 3 ? 'text-gradient' : ''}`}
                >
                  {word}
                  {i < HEADLINE.length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.9 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted text-balance"
          >
            Meridian is a senior strategy &amp; innovation consultancy. We turn
            ambitious ideas into measurable growth — strategy, design, engineering
            and AI under one roof.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 1.05 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.3}>
              <Button asChild variant="brand" size="lg">
                <Link href="/contact">
                  Book a consultation
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild variant="outline" size="lg">
              <Link href="/case-studies">
                <Play size={16} />
                See our work
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-10 flex items-center gap-6 text-sm text-ink-muted"
          >
            <div>
              <span className="font-display text-2xl font-semibold text-ink">98%</span>
              <p>Success rate</p>
            </div>
            <div className="h-8 w-px bg-ink/10" />
            <div>
              <span className="font-display text-2xl font-semibold text-ink">1,200+</span>
              <p>Clients served</p>
            </div>
            <div className="h-8 w-px bg-ink/10" />
            <div>
              <span className="font-display text-2xl font-semibold text-ink">20+</span>
              <p>Countries</p>
            </div>
          </motion.div>
        </div>

        {/* right: 3D dashboard */}
        <HeroDashboard />
      </motion.div>
    </section>
  );
}

function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-brand-400/30"
          style={{
            left: `${(i * 53) % 100}%`,
            top: `${(i * 31) % 100}%`,
            width: 4 + (i % 4) * 3,
            height: 4 + (i % 4) * 3,
          }}
          animate={{ y: [0, -40, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 5 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useRef(0);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = 'perspective(1200px)';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 1, ease: EASE_PREMIUM }}
      className="relative hidden lg:block"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ transition: 'transform 0.3s ease-out', transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* main dashboard card */}
        <div className="rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-lift backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-muted">Revenue growth</p>
              <p className="font-display text-2xl font-semibold text-ink">
                $4.82M
              </p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-accent-teal/10 px-2.5 py-1 text-xs font-medium text-accent-teal">
              <TrendingUp size={13} /> +34%
            </span>
          </div>
          <MiniChart />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { icon: Users, label: 'Leads', value: '2.4k' },
              { icon: Activity, label: 'Active', value: '87%' },
              { icon: TrendingUp, label: 'NRR', value: '128%' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-canvas-subtle p-3">
                <s.icon size={15} className="text-brand-600" />
                <p className="mt-2 text-sm font-semibold text-ink">{s.value}</p>
                <p className="text-[11px] text-ink-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* floating card 1 */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{ transform: 'translateZ(60px)' }}
          className="absolute -left-10 top-12 w-44 rounded-2xl border border-ink/10 bg-white p-4 shadow-lift"
        >
          <p className="text-xs text-ink-muted">Conversion</p>
          <p className="font-display text-xl font-semibold text-ink">+108%</p>
          <div className="mt-2 flex gap-1">
            {[40, 65, 50, 80, 95].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-gradient-to-t from-brand-500 to-accent-violet"
                style={{ height: h / 3 }}
              />
            ))}
          </div>
        </motion.div>

        {/* floating card 2 */}
        <motion.div
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          style={{ transform: 'translateZ(80px)' }}
          className="absolute -right-6 -bottom-8 w-40 rounded-2xl border border-ink/10 bg-ink p-4 text-white shadow-lift"
        >
          <p className="text-xs text-white/60">Client success</p>
          <p className="font-display text-2xl font-semibold">98%</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-accent-teal to-brand-400" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function MiniChart() {
  const pts = [20, 35, 28, 50, 42, 65, 58, 80, 72, 95];
  const max = Math.max(...pts);
  const d = pts
    .map((p, i) => {
      const x = (i / (pts.length - 1)) * 100;
      const y = 100 - (p / max) * 100;
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');
  return (
    <div className="mt-4 h-24">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3361ff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#3361ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${d} L100,100 L0,100 Z`}
          fill="url(#area)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        />
        <motion.path
          d={d}
          fill="none"
          stroke="#3361ff"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 1.4, ease: EASE_PREMIUM }}
        />
      </svg>
    </div>
  );
}
