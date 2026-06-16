"use client";

import { Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GlassCard } from "@/components/glass/glass-card";
import type { Observation } from "@/lib/data/types";
import { cn } from "@/lib/utils";

const TYPE_COLOR: Record<string, string> = {
  decision: "text-blue",
  architecture: "text-purple",
  config: "text-teal",
  bugfix: "text-red",
  pattern: "text-mint",
  project: "text-green",
  session_summary: "text-orange",
  discovery: "text-yellow",
  learning: "text-pink",
  manual: "text-ink-dim",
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

function MemoryCard({ o, delay }: { o: Observation; delay: number }) {
  const [open, setOpen] = useState(false);
  const color = TYPE_COLOR[o.type] ?? "text-ink-dim";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(delay, 0.3) }}
    >
      <GlassCard className="h-full p-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "text-[11px] font-semibold tracking-wide uppercase",
              color,
            )}
          >
            {o.type}
          </span>
          <span className="tabular text-xs text-ink-faint">
            {o.createdAt.slice(0, 10)}
          </span>
        </div>
        <h3 className="mt-2 leading-snug font-semibold text-ink">{o.title}</h3>
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed whitespace-pre-wrap text-ink-dim",
            !open && "line-clamp-4",
          )}
        >
          {o.content}
        </p>
        {o.content.length > 180 && (
          <button
            onClick={() => setOpen((v) => !v)}
            className="mt-2 text-xs font-medium text-blue hover:underline"
          >
            {open ? "ver menos" : "ver más"}
          </button>
        )}
        {o.topicKey && (
          <p className="mt-3 font-mono text-[11px] text-ink-faint">
            {o.topicKey}
          </p>
        )}
      </GlassCard>
    </motion.div>
  );
}

export function MemoryList({ observations }: { observations: Observation[] }) {
  const [filtro, setFiltro] = useState<string>("todos");
  const types = Array.from(new Set(observations.map((o) => o.type)));
  const visible =
    filtro === "todos"
      ? observations
      : observations.filter((o) => o.type === filtro);

  if (!observations.length) {
    return (
      <GlassCard className="flex flex-col items-center gap-3 p-12 text-center">
        <Sparkles className="h-8 w-8 text-ink-faint" />
        <p className="text-sm text-ink-dim">
          No se encontraron observaciones de engram para este proyecto.
        </p>
        <p className="max-w-md text-xs text-ink-faint">
          Se lee el SQLite local de engram en modo solo-lectura. Si la base no
          existe en la ruta esperada, esta vista queda vacía sin afectar al resto
          de la app.
        </p>
      </GlassCard>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        <Chip active={filtro === "todos"} onClick={() => setFiltro("todos")}>
          Todas · {observations.length}
        </Chip>
        {types.map((t) => (
          <Chip key={t} active={filtro === t} onClick={() => setFiltro(t)}>
            {t} · {observations.filter((o) => o.type === t).length}
          </Chip>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((o, i) => (
          <MemoryCard key={o.id} o={o} delay={i * 0.02} />
        ))}
      </div>
    </>
  );
}
