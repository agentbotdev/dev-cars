"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const PLATAFORMAS = [
  { n: "Instagram", grad: "from-pink/20 to-purple/20", dot: "bg-pink" },
  { n: "Facebook", grad: "from-blue/20 to-indigo/20", dot: "bg-blue" },
  { n: "Marketplace", grad: "from-teal/20 to-blue/20", dot: "bg-teal" },
  { n: "WhatsApp", grad: "from-green/20 to-mint/20", dot: "bg-green" },
  { n: "MercadoLibre", grad: "from-yellow/20 to-orange/20", dot: "bg-yellow" },
  { n: "OLX", grad: "from-purple/20 to-indigo/20", dot: "bg-purple" },
];

export function SimReplicacion() {
  return (
    <SimFrame label="Catalogo replicable">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1.6fr]">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05 }}
          className="glass-2 flex flex-col gap-2 rounded-2xl p-3"
        >
          <div className="aspect-video w-full rounded-xl bg-gradient-to-br from-teal/20 to-blue/20" />
          <div>
            <p className="text-sm font-semibold text-ink">VW Amarok 2021</p>
            <p className="text-[11px] text-ink-dim">Highline 4x4 · 58.000 km</p>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold tabular text-mint">USD 34.500</span>
            <span className="text-[10px] tabular text-ink-faint">$31.4M</span>
          </div>
          <div className="mt-1 flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />
            <span className="text-[10px] font-medium text-ink-dim">1 ficha · 6 destinos</span>
          </div>
        </motion.div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="h-px flex-1 origin-left bg-gradient-to-r from-blue/40 to-transparent"
            />
            <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
              Publicar en 1 click
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="h-px flex-1 origin-right bg-gradient-to-l from-blue/40 to-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {PLATAFORMAS.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.25 + i * 0.08 }}
                className={cn(
                  "glass-hover flex flex-col gap-1.5 rounded-xl bg-gradient-to-br p-2.5",
                  p.grad
                )}
              >
                <span className="text-xs font-semibold text-ink">{p.n}</span>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.45 + i * 0.08 }}
                    className={cn("h-1.5 w-1.5 rounded-full", p.dot)}
                  />
                  <span className="text-[10px] text-ink-dim">publicado</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SimFrame>
  );
}
