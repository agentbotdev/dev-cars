"use client";

import {
  Briefcase,
  Globe,
  Megaphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/glass/glass-card";
import type { ProductArea } from "@/lib/product/product-map";

export const AREA_ICONS: Record<string, LucideIcon> = {
  Globe,
  Briefcase,
  Megaphone,
  TrendingUp,
};

export function AreaCard({
  area,
  onClick,
}: {
  area: ProductArea;
  onClick: () => void;
}) {
  const Icon = AREA_ICONS[area.icon] ?? Globe;
  return (
    <button onClick={onClick} className="block w-full text-left">
      <GlassCard tilt className="h-full p-6">
        <div className="flex items-start justify-between">
          <span
            className="grid h-12 w-12 place-items-center rounded-2xl"
            style={{
              background: `color-mix(in oklab, ${area.accent} 22%, transparent)`,
            }}
          >
            <Icon
              className="h-6 w-6"
              style={{ color: area.accent }}
              strokeWidth={2.1}
            />
          </span>
          <div className="text-right">
            <p className="text-[11px] tracking-wide text-ink-faint uppercase">
              {area.fase}
            </p>
            <p className="tabular text-sm font-semibold text-ink">
              {area.monto}
            </p>
          </div>
        </div>
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
          {area.nombre}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-ink-dim">
          {area.resumen}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-ink-faint">
            {area.features.length} features
          </span>
          <span
            className="text-xs font-medium"
            style={{ color: area.accent }}
          >
            Explorar →
          </span>
        </div>
      </GlassCard>
    </button>
  );
}
