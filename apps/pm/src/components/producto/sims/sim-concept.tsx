"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { ProductFeature } from "@/lib/product/product-map";
import { SimFrame } from "./sim-frame";

/** Simulación genérica: flujo de pasos + detalles como nodos. Para features sin mockup dedicado. */
export function SimConcept({ feature }: { feature: ProductFeature }) {
  const pasos = feature.pasos ?? [];
  return (
    <SimFrame label={feature.nombre}>
      <div className="flex flex-col gap-5">
        {pasos.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {pasos.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.12 }}
                  className="glass rounded-xl px-3 py-2 text-xs font-medium text-ink"
                >
                  <span className="tabular mr-1.5 text-ink-faint">{i + 1}</span>
                  {p}
                </motion.div>
                {i < pasos.length - 1 && (
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-faint" />
                )}
              </div>
            ))}
          </div>
        )}
        <div className="grid gap-2 sm:grid-cols-2">
          {feature.detalles.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-start gap-2 rounded-xl bg-white/[0.03] p-3 text-sm text-ink-dim"
            >
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
              {d}
            </motion.div>
          ))}
        </div>
      </div>
    </SimFrame>
  );
}
