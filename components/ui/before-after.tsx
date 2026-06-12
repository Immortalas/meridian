'use client';

import { useRef, useState } from 'react';
import { clamp } from '@/lib/utils';

/**
 * Before/After comparison slider visualizing performance lift.
 * Drag the handle (or click anywhere) to reveal the "after" state.
 */
export function BeforeAfter({
  before,
  after,
}: {
  before: number;
  after: number;
}) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos(clamp(((clientX - rect.left) / rect.width) * 100, 2, 98));
  };

  return (
    <div
      ref={ref}
      className="relative h-44 w-full cursor-ew-resize select-none overflow-hidden"
      onMouseDown={(e) => {
        dragging.current = true;
        update(e.clientX);
      }}
      onMouseMove={(e) => dragging.current && update(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => update(e.touches[0].clientX)}
    >
      {/* after (full) */}
      <Panel value={after} label="After" tone="after" />
      {/* before (clipped) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Panel value={before} label="Before" tone="before" />
      </div>
      {/* handle */}
      <div
        className="absolute top-0 z-10 h-full w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lift">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 3L2 7l3 4M9 3l3 4-3 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  );
}

function Panel({
  value,
  label,
  tone,
}: {
  value: number;
  label: string;
  tone: 'before' | 'after';
}) {
  return (
    <div
      className={`absolute inset-0 flex flex-col justify-end p-4 ${
        tone === 'after'
          ? 'bg-gradient-to-br from-brand-600 to-accent-violet text-white'
          : 'bg-gradient-to-br from-canvas-subtle to-ink/10 text-ink'
      }`}
    >
      <span className="text-xs font-medium uppercase tracking-wider opacity-80">
        {label}
      </span>
      <span className="font-display text-3xl font-semibold">{value}</span>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-current/20">
        <div
          className="h-full rounded-full bg-current"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
