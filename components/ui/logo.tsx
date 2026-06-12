import { cn } from '@/lib/utils';

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <svg width="28" height="28" viewBox="0 0 38 38" fill="none" aria-hidden>
        <path
          d="M5 30V8l14 16L33 8v22"
          stroke="url(#logo-g)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="logo-g" x1="5" y1="8" x2="33" y2="30">
            <stop stopColor="#1d3ff5" />
            <stop offset="0.5" stopColor="#7c5cff" />
            <stop offset="1" stopColor="#12b6a8" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <span className="font-display text-xl font-semibold tracking-tight text-ink">
          Meridian
        </span>
      )}
    </span>
  );
}
