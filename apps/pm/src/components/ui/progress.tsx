import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  className,
  accent = "linear-gradient(90deg, var(--color-blue), var(--color-indigo))",
}: {
  value: number;
  className?: string;
  accent?: string;
}) {
  return (
    <div
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-white/10",
        className,
      )}
    >
      <div
        className="h-full rounded-full transition-[width] duration-1000 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: accent }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 132,
  stroke = 11,
  sublabel,
}: {
  value: number;
  size?: number;
  stroke?: number;
  sublabel?: string;
}) {
  const v = Math.min(100, Math.max(0, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (v / 100) * c;
  const gid = `ring-${size}-${Math.round(value)}`;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-blue)" />
            <stop offset="55%" stopColor="var(--color-indigo)" />
            <stop offset="100%" stopColor="var(--color-purple)" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.1s cubic-bezier(0.22,1,0.36,1)",
            filter: "drop-shadow(0 0 6px rgba(94,92,230,0.45))",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="tabular text-3xl font-semibold text-ink">{v}%</span>
        {sublabel && (
          <span className="mt-0.5 text-[11px] tracking-wide text-ink-faint uppercase">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
