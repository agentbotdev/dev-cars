"use client";

import type { ComponentType } from "react";
import type { ProductFeature, SimKey } from "@/lib/product/product-map";
import { SimBotWhatsapp } from "./sim-bot-whatsapp";
import { SimCatalogo } from "./sim-catalogo";
import { SimConcept } from "./sim-concept";
import { SimContratos } from "./sim-contratos";
import { SimCotizador } from "./sim-cotizador";
import { SimCRM } from "./sim-crm";
import { SimDashboard } from "./sim-dashboard";
import { SimMetricasVentas } from "./sim-metricas-ventas";
import { SimReplicacion } from "./sim-replicacion";
import { SimScoring } from "./sim-scoring";
import { SimVariantesIA } from "./sim-variantes-ia";

type SimComponent = ComponentType<{ feature: ProductFeature }>;

/** Wrapper para sims sin props (firma uniforme con SimConcept). */
const wrap = (C: ComponentType): SimComponent =>
  function Wrapped() {
    return <C />;
  };

/**
 * Registro SimKey → componente de simulación.
 * Lo no registrado cae a SimConcept (flujo conceptual con los pasos de la feature).
 */
const REGISTRY: Partial<Record<SimKey, SimComponent>> = {
  crm: wrap(SimCRM),
  "bot-whatsapp": wrap(SimBotWhatsapp),
  dashboard: wrap(SimDashboard),
  scoring: wrap(SimScoring),
  cotizador: wrap(SimCotizador),
  replicacion: wrap(SimReplicacion),
  "variantes-ia": wrap(SimVariantesIA),
  catalogo: wrap(SimCatalogo),
  "metricas-ventas": wrap(SimMetricasVentas),
  contratos: wrap(SimContratos),
};

export function FeatureSim({ feature }: { feature: ProductFeature }) {
  const Comp = REGISTRY[feature.sim] ?? SimConcept;
  return <Comp feature={feature} />;
}
