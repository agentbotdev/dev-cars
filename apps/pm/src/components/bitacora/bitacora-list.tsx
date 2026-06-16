"use client";

import { Bug, GitCommit, ScrollText, Wrench, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GlassCard } from "@/components/glass/glass-card";
import type { LogEntry, TipoBitacora } from "@/lib/data/types";
import { cn } from "@/lib/utils";

const TIPO: Record<
  TipoBitacora,
  { label: string; singular: string; icon: LucideIcon; text: string }
> = {
  handoff: { label: "Handoffs", singular: "Handoff", icon: ScrollText, text: "text-blue" },
  decision: { label: "Decisiones", singular: "Decisión", icon: GitCommit, text: "text-purple" },
  error: { label: "Errores", singular: "Error", icon: Bug, text: "text-red" },
  deuda: { label: "Deuda", singular: "Deuda", icon: Wrench, text: "text-orange" },
};

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors",
        active
          ? "bg-white/10 text-ink ring-white/15"
          : "text-ink-dim ring-white/10 hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

export function BitacoraList({ entries }: { entries: LogEntry[] }) {
  const [filtro, setFiltro] = useState<TipoBitacora | "todos">("todos");
  const tipos = Object.keys(TIPO) as TipoBitacora[];
  const visible =
    filtro === "todos" ? entries : entries.filter((e) => e.tipo === filtro);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        <Chip active={filtro === "todos"} onClick={() => setFiltro("todos")}>
          Todos · {entries.length}
        </Chip>
        {tipos.map((t) => {
          const T = TIPO[t];
          const Icon = T.icon;
          return (
            <Chip key={t} active={filtro === t} onClick={() => setFiltro(t)}>
              <Icon className="h-3.5 w-3.5" /> {T.label} ·{" "}
              {entries.filter((e) => e.tipo === t).length}
            </Chip>
          );
        })}
      </div>

      <div className="relative space-y-3 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-white/10">
        {visible.map((e, i) => {
          const T = TIPO[e.tipo];
          const Icon = T.icon;
          return (
            <motion.div
              key={`${e.path}-${i}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.3) }}
              className="relative pl-11"
            >
              <span
                className={cn(
                  "glass absolute top-3 left-0 grid h-8 w-8 place-items-center rounded-full",
                  T.text,
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <GlassCard className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "text-[11px] font-semibold tracking-wide uppercase",
                      T.text,
                    )}
                  >
                    {T.singular}
                  </span>
                  {e.fecha && (
                    <span className="tabular text-xs text-ink-faint">
                      {e.fecha}
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-sm font-semibold text-ink">
                  {e.titulo}
                </h3>
                {e.resumen && (
                  <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-ink-dim">
                    {e.resumen}
                  </p>
                )}
                <p className="mt-2 font-mono text-[11px] text-ink-faint">
                  {e.path}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
        {visible.length === 0 && (
          <p className="pl-11 text-sm text-ink-dim">Sin entradas.</p>
        )}
      </div>
    </>
  );
}
