"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const STATS = [
  { label: "Facturacion", value: "US$ 482K", delta: "+12%", color: "text-blue" },
  { label: "Ganancia neta", value: "US$ 96K", delta: "+8%", color: "text-green" },
  { label: "Margen", value: "19.9%", delta: "+2.1%", color: "text-purple" },
  { label: "Autos vendidos", value: "37", delta: "+5", color: "text-teal" },
];

const BARS = [
  { m: "Ene", h: 48 },
  { m: "Feb", h: 62 },
  { m: "Mar", h: 41 },
  { m: "Abr", h: 78 },
  { m: "May", h: 66 },
  { m: "Jun", h: 92 },
];

const TOP = [
  { n: "VW Amarok V6", margen: "US$ 9.8K", color: "from-blue/20" },
  { n: "Toyota Hilux SRX", margen: "US$ 8.2K", color: "from-teal/20" },
  { n: "Ford Ranger Limited", margen: "US$ 6.5K", color: "from-purple/20" },
];

export function SimDashboard() {
  return (
    <SimFrame label="Dashboard contable">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-3"
            >
              <p className="text-[10px] font-medium uppercase tracking-wide text-ink-faint">
                {s.label}
              </p>
              <p className="mt-1 text-lg font-semibold text-ink tabular">{s.value}</p>
              <span className={cn("mt-0.5 inline-block text-[11px] font-semibold tabular", s.color)}>
                {s.delta}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          <div className="glass rounded-2xl p-4 lg:col-span-3">
            <p className="mb-3 text-xs font-semibold text-ink">Ventas por mes</p>
            <div className="flex h-32 items-end justify-between gap-2">
              {BARS.map((b, i) => (
                <div key={b.m} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-full w-full items-end">
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: `${b.h}%`, opacity: 1 }}
                      transition={{ delay: i * 0.08, type: "spring", stiffness: 120, damping: 18 }}
                      className="w-full rounded-lg bg-gradient-to-t from-blue/30 to-blue/60"
                    />
                  </div>
                  <span className="text-[10px] text-ink-faint tabular">{b.m}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-4 lg:col-span-2">
            <p className="mb-3 text-xs font-semibold text-ink">Top 3 vehiculos rentables</p>
            <div className="flex flex-col gap-2">
              {TOP.map((t, i) => (
                <motion.div
                  key={t.n}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className={cn(
                    "flex items-center justify-between rounded-xl bg-gradient-to-br to-transparent p-2.5",
                    t.color,
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.08] text-[10px] font-bold text-ink-dim tabular">
                      {i + 1}
                    </span>
                    <span className="text-xs font-medium text-ink">{t.n}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-green tabular">{t.margen}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SimFrame>
  );
}
