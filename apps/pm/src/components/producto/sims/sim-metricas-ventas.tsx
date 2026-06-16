"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const STAGES = [
  { t: "Leads", v: 240, pct: 100, color: "bg-blue", text: "text-blue" },
  { t: "Contactados", v: 180, pct: 75, color: "bg-indigo", text: "text-indigo" },
  { t: "Negociacion", v: 64, pct: 27, color: "bg-purple", text: "text-purple" },
  { t: "Cierres", v: 18, pct: 8, color: "bg-green", text: "text-green" },
];

const STATS = [
  { t: "Conversion", v: "7.5%", sub: "leads a cierre", text: "text-green" },
  { t: "1a respuesta", v: "2 min", sub: "tiempo promedio", text: "text-teal" },
];

export function SimMetricasVentas() {
  return (
    <SimFrame label="Metricas de ventas">
      <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <div className="glass-2 rounded-2xl p-3.5">
          <p className="mb-3 text-[11px] font-semibold text-ink-dim">
            Embudo de conversion
          </p>
          <div className="flex flex-col gap-2.5">
            {STAGES.map((s, i) => (
              <div key={s.t} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-ink">{s.t}</span>
                  <span className="text-ink-faint tabular">{s.pct}%</span>
                </div>
                <div className="h-7 w-full rounded-lg bg-white/[0.04]">
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: `${s.pct}%`, opacity: 1 }}
                    transition={{ delay: i * 0.12, duration: 0.7, ease: "easeOut" }}
                    className={cn(
                      "flex h-full items-center rounded-lg px-2.5",
                      s.color,
                      "bg-gradient-to-r from-transparent to-white/10",
                    )}
                  >
                    <span className="text-xs font-semibold tabular text-ink">
                      {s.v}
                    </span>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {STATS.map((st, i) => (
            <motion.div
              key={st.t}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="glass glass-hover flex flex-1 flex-col justify-center rounded-2xl p-3.5"
            >
              <p className="text-[11px] font-medium text-ink-dim">{st.t}</p>
              <p className={cn("mt-1 text-2xl font-bold tabular", st.text)}>
                {st.v}
              </p>
              <p className="mt-0.5 text-[10px] text-ink-faint">{st.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SimFrame>
  );
}
