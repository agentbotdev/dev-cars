import { GlassCard } from "@/components/glass/glass-card";
import { StatusBadge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress";
import type { Phase } from "@/lib/data/types";

export function PhaseCard({ phase, label }: { phase: Phase; label: string }) {
  return (
    <GlassCard tilt className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-[0.16em] text-ink-faint uppercase">
          {label}
        </span>
        <StatusBadge estado={phase.estado} />
      </div>
      <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
        {phase.nombre}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-dim">
        {phase.entregable}
      </p>
      <div className="mt-auto pt-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="tabular font-medium text-ink">{phase.monto}</span>
          <span className="tabular text-ink-dim">{phase.avance}%</span>
        </div>
        <ProgressBar value={phase.avance} />
      </div>
    </GlassCard>
  );
}
