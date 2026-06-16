"use client";

import { motion } from "motion/react";
import { Pill } from "@/components/ui/badge";
import type { Task } from "@/lib/data/types";
import { CARRIL_META, PRIORIDAD_META } from "@/lib/estados";
import { cn } from "@/lib/utils";

export function TaskCard({
  task,
  onClick,
}: {
  task: Task;
  onClick: () => void;
}) {
  const carril = CARRIL_META[task.carril];
  const prioridad = task.prioridad ? PRIORIDAD_META[task.prioridad] : null;

  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="glass glass-hover block w-full rounded-2xl p-3.5 text-left"
    >
      <div className="flex items-center justify-between gap-2">
        <Pill>{task.id}</Pill>
        <span className={cn("text-sm", carril.text)} title={carril.label}>
          {carril.emoji}
        </span>
      </div>
      <p className="mt-2.5 text-sm leading-snug font-medium text-ink">
        {task.titulo}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="truncate text-[11px] text-ink-faint">{task.epica}</span>
        {prioridad && (
          <span className={cn("text-[11px] font-medium", prioridad.text)}>
            ● {prioridad.label}
          </span>
        )}
      </div>
    </motion.button>
  );
}
