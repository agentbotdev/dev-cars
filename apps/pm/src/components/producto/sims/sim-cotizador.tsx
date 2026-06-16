"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const TABS = ["Contado", "Cuotas", "Entrega + Cuotas"];

const SLIDERS = [
  { label: "Anticipo", value: "40%", pct: 40, color: "from-blue/30 to-blue/10", thumb: "bg-blue" },
  { label: "Plazo", value: "24 cuotas", pct: 50, color: "from-teal/30 to-teal/10", thumb: "bg-teal" },
];

export function SimCotizador() {
  return (
    <SimFrame label="Cotizador">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-2">
          {TABS.map((t, i) => (
            <motion.button
              key={t}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={cn(
                "rounded-xl px-2 py-2 text-[11px] font-semibold transition",
                i === 1
                  ? "glass-2 text-ink"
                  : "bg-white/[0.03] text-ink-faint glass-hover"
              )}
            >
              {t}
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="glass flex items-center justify-between rounded-2xl px-4 py-3"
        >
          <div>
            <p className="text-[11px] text-ink-faint">VW Taos Comfortline</p>
            <p className="text-xs text-ink-dim">Precio del vehículo</p>
          </div>
          <p className="text-lg font-bold tabular text-ink">USD 18.500</p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {SLIDERS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 + i * 0.08 }}
              className="flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-ink-dim">{s.label}</span>
                <span className="text-[11px] font-semibold tabular text-ink">{s.value}</span>
              </div>
              <div className="relative h-2 rounded-full bg-white/[0.06]">
                <div
                  className={cn("absolute inset-y-0 left-0 rounded-full bg-gradient-to-r", s.color)}
                  style={{ width: `${s.pct}%` }}
                />
                <div
                  className={cn(
                    "absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/40",
                    s.thumb
                  )}
                  style={{ left: `${s.pct}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48 }}
          className="glass-2 flex items-end justify-between rounded-2xl px-4 py-4"
        >
          <div>
            <p className="text-[11px] text-ink-faint">Cuota mensual estimada</p>
            <p className="text-2xl font-bold tabular text-mint">ARS 412.800</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-ink-faint">Total a pagar</p>
            <p className="text-sm font-semibold tabular text-ink-dim">USD 22.140</p>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.56 }}
          className="flex items-center justify-center gap-2 rounded-full bg-green/20 px-4 py-3 text-sm font-semibold text-green border border-green/30 glass-hover"
        >
          <span className="h-2 w-2 rounded-full bg-green" />
          Cotizar por WhatsApp
        </motion.button>
      </div>
    </SimFrame>
  );
}
