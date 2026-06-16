"use client";

import { ChevronLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { GlassCard } from "@/components/glass/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { PRODUCT_AREAS } from "@/lib/product/product-map";
import { cn } from "@/lib/utils";
import { AREA_ICONS, AreaCard } from "./area-card";
import { FeatureSim } from "./sims";

const ESTADO_FEATURE: Record<string, { label: string; cls: string }> = {
  listo: { label: "Listo", cls: "text-green" },
  en_curso: { label: "En curso", cls: "text-blue" },
  planificado: { label: "Planificado", cls: "text-ink-faint" },
};

export function ProductExplorer() {
  const [areaId, setAreaId] = useState<string | null>(null);
  const [featureId, setFeatureId] = useState<string | null>(null);

  const area = PRODUCT_AREAS.find((a) => a.id === areaId) ?? null;
  const feature =
    area?.features.find((f) => f.id === featureId) ?? area?.features[0] ?? null;

  function openArea(id: string) {
    const a = PRODUCT_AREAS.find((x) => x.id === id);
    if (!a) return;
    setAreaId(id);
    setFeatureId(a.features[0]?.id ?? null);
  }

  // Nivel 1 — grilla de áreas
  if (!area) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {PRODUCT_AREAS.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.06}>
            <AreaCard area={a} onClick={() => openArea(a.id)} />
          </Reveal>
        ))}
      </div>
    );
  }

  const Icon = AREA_ICONS[area.icon];

  // Nivel 2/3 — área + features + simulación
  return (
    <div>
      <button
        onClick={() => {
          setAreaId(null);
          setFeatureId(null);
        }}
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-ink-dim transition-colors hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" /> Volver a áreas
      </button>

      <GlassCard className="mb-6 p-6">
        <div className="flex items-start gap-4">
          <span
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
            style={{
              background: `color-mix(in oklab, ${area.accent} 22%, transparent)`,
            }}
          >
            {Icon && (
              <Icon
                className="h-6 w-6"
                style={{ color: area.accent }}
                strokeWidth={2.1}
              />
            )}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-ink">
                {area.nombre}
              </h2>
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] text-ink-dim">
                {area.fase} · {area.monto}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">
              {area.resumen}
            </p>
            <p
              className="mt-2 text-xs italic"
              style={{ color: area.accent }}
            >
              {area.gap}
            </p>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        {/* Lista de features (scroll horizontal en mobile, columna en desktop) */}
        <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {area.features.map((f) => {
            const active = f.id === feature?.id;
            const est = ESTADO_FEATURE[f.estado];
            return (
              <button
                key={f.id}
                onClick={() => setFeatureId(f.id)}
                className={cn(
                  "shrink-0 rounded-2xl p-3.5 text-left transition lg:w-full",
                  active ? "glass-2" : "glass glass-hover",
                )}
              >
                <p className="text-sm font-semibold whitespace-nowrap text-ink lg:whitespace-normal">
                  {f.nombre}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-faint lg:line-clamp-2">
                  {f.tagline}
                </p>
                <span
                  className={cn("mt-1.5 inline-block text-[10px] font-medium", est.cls)}
                >
                  ● {est.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel de la feature activa + su simulación */}
        <AnimatePresence mode="wait">
          {feature && (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {feature.nombre}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-dim">
                  {feature.descripcion}
                </p>
              </div>
              <FeatureSim feature={feature} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
