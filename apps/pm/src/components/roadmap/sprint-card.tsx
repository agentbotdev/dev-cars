import { GlassCard } from "@/components/glass/glass-card";
import { ProgressBar } from "@/components/ui/progress";
import type { Sprint } from "@/lib/data/types";
import { ESTADO_META } from "@/lib/estados";
import { cn } from "@/lib/utils";

export function SprintCard({
  sprint,
  current,
}: {
  sprint: Sprint;
  current?: boolean;
}) {
  const total = sprint.items.length;
  const hechos = sprint.items.filter((i) => i.estado === "hecho").length;
  const avance = total ? Math.round((hechos / total) * 100) : 0;

  return (
    <GlassCard
      tilt
      strong={current}
      className={cn("flex h-full flex-col p-5", current && "ring-1 ring-blue/40")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold tracking-tight text-ink">
              {sprint.nombre}
            </h3>
            {current && (
              <span className="rounded-full bg-blue/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-blue uppercase ring-1 ring-inset ring-blue/40">
                Ahora
              </span>
            )}
          </div>
          {sprint.hito && (
            <p className="mt-0.5 text-xs text-ink-faint">Hito {sprint.hito}</p>
          )}
        </div>
        <span className="tabular text-sm text-ink-dim">{avance}%</span>
      </div>

      <ProgressBar value={avance} className="mt-3" />

      <ul className="mt-4 space-y-1.5">
        {sprint.items.map((it, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm">
            <span
              className={cn(
                "mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full",
                ESTADO_META[it.estado].dot,
              )}
            />
            <span
              className={cn(
                "leading-snug",
                it.estado === "hecho"
                  ? "text-ink-faint line-through"
                  : "text-ink-dim",
              )}
            >
              {it.texto}
            </span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
