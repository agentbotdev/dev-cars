import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Circle,
  Clock,
  GitBranch,
  type LucideIcon,
} from "lucide-react";
import { PhaseCard } from "@/components/overview/phase-card";
import { GlassCard } from "@/components/glass/glass-card";
import { Pill, StatusBadge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressRing } from "@/components/ui/progress";
import { Reveal } from "@/components/ui/reveal";
import { getDashboard } from "@/lib/data/dashboard";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-sm font-semibold tracking-[0.16em] text-ink-faint uppercase">
      {children}
    </h2>
  );
}

function StatTile({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <Icon className={cn("h-5 w-5", color)} strokeWidth={2.1} />
      <p className="tabular mt-3 text-2xl font-semibold text-ink">{value}</p>
      <p className="text-xs text-ink-dim">{label}</p>
    </div>
  );
}

export default async function OverviewPage() {
  const { health, phases, proximosHitos, bloqueadas, decisionesAbiertas } =
    await getDashboard();

  const stats = [
    { label: "Hechas", value: health.hechas, icon: CheckCircle2, color: "text-green" },
    { label: "En curso", value: health.enCurso, icon: Clock, color: "text-blue" },
    { label: "Bloqueadas", value: health.bloqueadas, icon: Ban, color: "text-red" },
    { label: "Pendientes", value: health.pendientes, icon: Circle, color: "text-ink-dim" },
  ] as const;

  return (
    <div className="space-y-12">
      <Reveal>
        <PageHeader
          eyebrow="Mission Control"
          title="AgentBot Autos"
          subtitle="Solución todo-en-uno para agencias de autos: web pública, bot de WhatsApp y software interno que cierra y mide el gap de venta en cada paso."
        />
      </Reveal>

      {/* Hero: avance global + stats */}
      <Reveal delay={0.05}>
        <GlassCard strong className="p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex items-center gap-6">
              <ProgressRing value={health.avance} sublabel="Avance" />
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-ink">
                  Estado del proyecto
                </h2>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink-dim">
                  {health.totalTareas} tareas trackeadas ·{" "}
                  {health.decisionesAbiertas} decisiones por confirmar.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => (
                <StatTile key={s.label} {...s} />
              ))}
            </div>
          </div>
        </GlassCard>
      </Reveal>

      {/* Fases */}
      <section>
        <SectionTitle>Fases del proyecto</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase, i) => (
            <Reveal key={phase.id} delay={0.04 * i}>
              <PhaseCard phase={phase} label={String(i + 1).padStart(2, "0")} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Próximos hitos + necesita atención */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <GlassCard className="h-full p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <GitBranch className="h-[18px] w-[18px] text-blue" strokeWidth={2.1} />
              <h3 className="font-semibold tracking-tight text-ink">
                Próximos hitos
              </h3>
            </div>
            <ul className="space-y-1">
              {proximosHitos.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/[0.03]"
                >
                  <span className="tabular grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-xs font-semibold text-ink ring-1 ring-inset ring-white/10">
                    {m.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">
                      {m.nombre}
                    </p>
                    {m.dependeDe.length > 0 && (
                      <p className="text-xs text-ink-faint">
                        depende de {m.dependeDe.join(", ")}
                      </p>
                    )}
                  </div>
                  <StatusBadge estado={m.estado} />
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.05}>
          <GlassCard className="h-full p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <AlertTriangle
                className="h-[18px] w-[18px] text-orange"
                strokeWidth={2.1}
              />
              <h3 className="font-semibold tracking-tight text-ink">
                Necesita atención
              </h3>
            </div>

            <p className="mb-2 text-xs tracking-wide text-ink-faint uppercase">
              Tareas bloqueadas ({bloqueadas.length})
            </p>
            {bloqueadas.length ? (
              <ul className="mb-5 space-y-1.5">
                {bloqueadas.map((t) => (
                  <li key={t.id} className="flex items-center gap-2 text-sm">
                    <Pill>{t.id}</Pill>
                    <span className="truncate text-ink-dim">{t.titulo}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mb-5 text-sm text-ink-dim">Ninguna 🎉</p>
            )}

            <p className="mb-2 text-xs tracking-wide text-ink-faint uppercase">
              Decisiones por confirmar ({decisionesAbiertas.length})
            </p>
            <ul className="space-y-1.5">
              {decisionesAbiertas.map((d) => (
                <li key={d.id} className="flex items-center gap-2 text-sm">
                  <Pill>{d.id}</Pill>
                  <span className="truncate text-ink-dim">{d.tema}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
