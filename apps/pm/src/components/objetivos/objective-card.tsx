import { GlassCard } from "@/components/glass/glass-card";
import { Pill } from "@/components/ui/badge";
import type { Objective } from "@/lib/data/types";

export function ObjectiveCard({ o }: { o: Objective }) {
  return (
    <GlassCard tilt className="flex h-full flex-col p-5">
      {o.id !== "—" && <Pill>{o.id}</Pill>}
      <p className="mt-3 text-sm leading-snug font-medium text-ink">{o.texto}</p>
      {o.kpi && (
        <p className="mt-auto pt-3 text-xs leading-relaxed text-ink-dim">
          <span className="text-ink-faint">Cómo se mide: </span>
          {o.kpi}
        </p>
      )}
    </GlassCard>
  );
}
