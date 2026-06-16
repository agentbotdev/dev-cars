"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const VARIANTES = [
  { label: "Fondo negro", grad: "from-white/[0.10] to-white/[0.02]" },
  { label: "Fondo blanco", grad: "from-white/[0.18] to-white/[0.06]" },
  { label: "Ambientada", grad: "from-teal/20 to-blue/10" },
  { label: "Frontal", grad: "from-indigo/20 to-purple/10" },
  { label: "3/4", grad: "from-orange/20 to-yellow/10" },
  { label: "Interior", grad: "from-purple/20 to-pink/10" },
];

export function SimVariantesIA() {
  return (
    <SimFrame label="Variantes IA de fotos">
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center gap-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative h-28 w-32 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] sm:h-32 sm:w-40"
          >
            <span className="absolute bottom-1.5 left-1.5 rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-ink-dim">
              VW Amarok
            </span>
          </motion.div>
          <span className="text-[11px] font-semibold text-ink">Original</span>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-1 text-purple"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <span className="text-[9px] font-medium text-ink-faint">genera</span>
        </motion.div>

        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3">
          {VARIANTES.map((v, i) => (
            <motion.div
              key={v.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className={cn(
                "relative h-16 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br",
                v.grad
              )}
            >
              <span className="absolute bottom-1 left-1.5 text-[9px] font-medium text-ink-dim">
                {v.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-4 flex items-center justify-center"
      >
        <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-green" />
          <span className="tabular">30</span>
          <span className="font-medium text-ink-dim">fotos generadas</span>
        </span>
      </motion.div>
    </SimFrame>
  );
}
