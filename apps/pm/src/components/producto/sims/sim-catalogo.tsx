"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const FILTROS = ["Todas", "SUV", "Sedan", "Pickup", "0km"] as const;
const ACTIVO = "SUV";

const AUTOS = [
  { marca: "VW", modelo: "Taos Comfortline", precio: 28900, km: "0", anio: 2024, grad: "from-blue/30 to-indigo/10" },
  { marca: "Toyota", modelo: "Hilux SRV 4x4", precio: 41500, km: "32.000", anio: 2022, grad: "from-teal/30 to-green/10" },
  { marca: "Ford", modelo: "Territory Titanium", precio: 33200, km: "18.500", anio: 2023, grad: "from-orange/30 to-red/10" },
  { marca: "Fiat", modelo: "Cronos Drive", precio: 16800, km: "45.200", anio: 2021, grad: "from-purple/30 to-pink/10" },
];

export function SimCatalogo() {
  return (
    <SimFrame label="Catalogo dinamico">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTROS.map((f, i) => (
            <motion.button
              key={f}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-medium transition",
                f === ACTIVO
                  ? "bg-blue/20 text-blue border border-blue/40"
                  : "glass-hover text-ink-dim border border-white/[0.06]",
              )}
            >
              {f}
            </motion.button>
          ))}
          <span className="ml-auto text-[10px] text-ink-faint tabular">142 unidades</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {AUTOS.map((a, i) => (
            <motion.div
              key={a.modelo}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="glass overflow-hidden rounded-2xl"
            >
              <div className={cn("relative h-20 bg-gradient-to-br", a.grad)}>
                <span className="absolute left-2 top-2 rounded-full bg-white/[0.08] px-2 py-0.5 text-[9px] font-semibold text-ink">
                  {a.marca}
                </span>
                <span className="absolute right-2 top-2 rounded-full bg-white/[0.08] px-2 py-0.5 text-[9px] text-ink-dim tabular">
                  {a.anio}
                </span>
              </div>
              <div className="flex flex-col gap-1 p-2.5">
                <p className="truncate text-xs font-semibold text-ink">{a.modelo}</p>
                <p className="text-sm font-bold text-green tabular">USD {a.precio.toLocaleString("es-AR")}</p>
                <div className="flex items-center gap-1 text-[10px] text-ink-faint tabular">
                  <span>{a.km} km</span>
                  <span className="text-ink-faint/50">•</span>
                  <span>{a.anio}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SimFrame>
  );
}
