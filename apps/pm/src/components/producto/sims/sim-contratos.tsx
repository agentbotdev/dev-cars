"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const LINES = ["w-3/4", "w-full", "w-5/6", "w-2/3", "w-full", "w-1/2"];

const STEPS = [
  { t: "Generado", desc: "Plantilla autocompletada", done: true },
  { t: "Enviado", desc: "WhatsApp al comprador", done: true },
  { t: "Firmado", desc: "Firma digital validada", done: true },
  { t: "Cargado", desc: "Subido al expediente", done: false },
];

export function SimContratos() {
  return (
    <SimFrame label="Contratos automatizados">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Documento */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-2xl p-4"
        >
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue/20 text-xs font-bold text-blue">
              PDF
            </span>
            <p className="text-xs font-semibold leading-tight text-ink">
              Contrato de compraventa - VW Amarok
            </p>
          </div>
          <div className="flex flex-col gap-2">
            {LINES.map((w, i) => (
              <motion.div
                key={`line-${i}`}
                initial={{ opacity: 0, scaleX: 0.6 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.15 + i * 0.07 }}
                style={{ transformOrigin: "left" }}
                className={cn("h-2 rounded-full bg-white/10", w)}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="h-6 w-20 rounded-md bg-white/[0.06]" />
            <span className="text-[10px] tabular text-ink-faint">USD 38.500</span>
          </div>
        </motion.div>

        {/* Timeline vertical */}
        <div className="relative flex flex-col gap-3 pl-1">
          <span className="absolute bottom-3 left-[14px] top-3 w-px bg-white/10" />
          {STEPS.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="relative z-10 flex items-start gap-3"
            >
              <span
                className={cn(
                  "flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold",
                  s.done
                    ? "bg-green/20 text-green"
                    : "bg-yellow/20 text-yellow ring-2 ring-yellow/40"
                )}
              >
                {s.done ? "✓" : i + 1}
              </span>
              <div className="pt-0.5">
                <p
                  className={cn(
                    "text-xs font-semibold",
                    s.done ? "text-ink" : "text-yellow"
                  )}
                >
                  {s.t}
                </p>
                <p className="text-[10px] text-ink-dim">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SimFrame>
  );
}
