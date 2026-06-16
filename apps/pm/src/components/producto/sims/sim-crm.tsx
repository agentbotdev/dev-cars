"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const COLS = [
  { t: "Nuevo", dot: "bg-white/40", leads: [{ n: "Carlos M.", temp: "frío" }, { n: "Ana R.", temp: "frío" }] },
  { t: "Contactado", dot: "bg-blue", leads: [{ n: "Jorge P.", temp: "tibio" }] },
  { t: "Negociación", dot: "bg-orange", leads: [{ n: "Lucía F.", temp: "caliente" }, { n: "Diego S.", temp: "caliente" }] },
  { t: "Cierre", dot: "bg-green", leads: [{ n: "Marta L.", temp: "en cierre" }] },
] as const;

const TEMP: Record<string, string> = {
  "frío": "text-ink-faint",
  tibio: "text-blue",
  caliente: "text-orange",
  "en cierre": "text-green",
};

export function SimCRM() {
  return (
    <SimFrame label="CRM · Pipeline de ventas">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {COLS.map((col, ci) => (
          <div key={col.t} className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <span className={cn("h-2 w-2 rounded-full", col.dot)} />
              <span className="text-[11px] font-semibold text-ink">{col.t}</span>
            </div>
            {col.leads.map((l, li) => (
              <motion.div
                key={l.n}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: ci * 0.12 + li * 0.08 }}
                className="glass rounded-xl p-2.5"
              >
                <p className="text-xs font-medium text-ink">{l.n}</p>
                <p className={cn("text-[10px]", TEMP[l.temp])}>● {l.temp}</p>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </SimFrame>
  );
}
