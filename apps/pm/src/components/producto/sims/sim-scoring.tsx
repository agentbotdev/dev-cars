"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const BARS = [8, 16, 24, 14, 30, 22, 36, 18, 28, 40, 20, 34, 26, 42, 16, 30, 22, 38, 14, 28, 20, 32, 18, 24];

const TRANSCRIPT = [
  { who: "Agente IA", txt: "Confirmame tu nombre completo y DNI, por favor.", me: false },
  { who: "Cliente", txt: "Martin Gimenez, 34.215.890.", me: true },
  { who: "Agente IA", txt: "Perfecto. La sena de USD 2.000 ya figura acreditada.", me: false },
];

const CHECKS = [
  { t: "Identidad", color: "teal" },
  { t: "Pago", color: "blue" },
  { t: "Garantia", color: "mint" },
];

export function SimScoring() {
  return (
    <SimFrame label="Scoring por voz IA">
      <div className="flex flex-col gap-3.5">
        {/* Waveform */}
        <div className="glass rounded-2xl p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-teal" />
              <span className="text-[11px] font-semibold text-ink">Llamada de verificacion</span>
            </div>
            <span className="text-[10px] tabular text-ink-faint">00:47</span>
          </div>
          <div className="flex h-12 items-center justify-center gap-[3px]">
            {BARS.map((h, i) => (
              <motion.span
                key={i}
                className={cn("w-[3px] rounded-full", i % 2 === 0 ? "bg-teal" : "bg-blue")}
                initial={{ height: 4, opacity: 0.3 }}
                animate={{ height: [h * 0.5, h, h * 0.6], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}
              />
            ))}
          </div>
        </div>

        {/* Transcript */}
        <div className="flex flex-col gap-1.5">
          {TRANSCRIPT.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className={cn("flex", l.me ? "justify-end" : "justify-start")}
            >
              <div className={cn("max-w-[80%] rounded-xl px-2.5 py-1.5", l.me ? "glass-2" : "bg-white/[0.04]")}>
                <p className={cn("text-[9px] font-semibold uppercase tracking-wide", l.me ? "text-blue" : "text-teal")}>
                  {l.who}
                </p>
                <p className="text-[11px] leading-snug text-ink-dim">{l.txt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Resultado */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass rounded-2xl p-3"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-medium text-ink-dim">Resultado del scoring</span>
            <span className="flex items-center gap-1 rounded-full border border-green bg-green/15 px-2 py-0.5 text-[10px] font-bold text-green">
              <span className="h-1.5 w-1.5 rounded-full bg-green" />
              Aprobado
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {CHECKS.map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.85 + i * 0.08 }}
                className={cn("flex items-center gap-1.5 rounded-xl px-2 py-1.5", `bg-${c.color}/10 border border-${c.color}/20`)}
              >
                <svg viewBox="0 0 16 16" className={cn("h-3 w-3 shrink-0", `text-${c.color}`)} fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M3 8.5l3.5 3.5L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[10px] font-medium text-ink">{c.t}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SimFrame>
  );
}
