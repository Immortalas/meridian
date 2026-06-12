'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_PREMIUM } from '@/lib/motion';

/**
 * Cinematic splash screen:
 * - Logo reveal
 * - Loading percentage counter (0 → 100)
 * - Animated progress bar
 * - Floating background particles
 * - Curtain transition into the homepage
 * Total duration ~2.6s.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Only show once per session for a fast return experience.
    if (sessionStorage.getItem('meridian:loaded')) {
      setDone(true);
      return;
    }
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const DURATION = 2200;

    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out cubic so it accelerates then settles
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem('meridian:loaded', '1');
          document.body.style.overflow = '';
        }, 350);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: EASE_PREMIUM }}
        >
          {/* particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-brand-400/50"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 100}%`,
                }}
                animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
                transition={{
                  duration: 3 + (i % 5),
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE_PREMIUM }}
            className="relative flex items-center gap-3"
          >
            <Logo />
            <span className="font-display text-3xl font-semibold tracking-tight">
              Meridian
            </span>
          </motion.div>

          <div className="relative mt-10 w-64">
            <div className="h-px w-full overflow-hidden bg-white/15">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-400 via-accent-violet to-accent-teal"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between font-mono text-xs text-white/50">
              <span>Loading experience</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Logo() {
  return (
    <motion.svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      initial="hidden"
      animate="show"
    >
      <motion.path
        d="M5 30V8l14 16L33 8v22"
        stroke="url(#g)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 1.1, ease: EASE_PREMIUM },
          },
        }}
      />
      <defs>
        <linearGradient id="g" x1="5" y1="8" x2="33" y2="30">
          <stop stopColor="#598dff" />
          <stop offset="0.5" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#12b6a8" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
