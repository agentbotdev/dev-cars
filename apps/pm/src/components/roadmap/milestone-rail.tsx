"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { Milestone } from "@/lib/data/types";
import { ESTADO_META } from "@/lib/estados";
import { cn } from "@/lib/utils";

export function MilestoneRail({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="flex items-stretch gap-1 overflow-x-auto pb-1">
      {milestones.map((m, i) => {
        const meta = ESTADO_META[m.estado];
        return (
          <div key={m.id} className="flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.06,
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="glass glass-hover flex w-[140px] shrink-0 flex-col items-center gap-2 rounded-2xl px-3 py-4"
            >
              <span
                className={cn(
                  "tabular grid h-10 w-10 place-items-center rounded-full text-sm font-bold ring-2 ring-inset",
                  meta.text,
                  meta.ring,
                )}
              >
                {m.id}
              </span>
              <span className="line-clamp-2 text-center text-[11px] leading-tight text-ink-dim">
                {m.nombre}
              </span>
              {m.dependeDe.length > 0 && (
                <span className="text-[10px] text-ink-faint">
                  ← {m.dependeDe.join(", ")}
                </span>
              )}
              <span className={cn("text-[10px] font-medium", meta.text)}>
                {meta.label}
              </span>
            </motion.div>
            {i < milestones.length - 1 && (
              <ArrowRight className="mx-0.5 h-4 w-4 shrink-0 text-ink-faint" />
            )}
          </div>
        );
      })}
    </div>
  );
}
