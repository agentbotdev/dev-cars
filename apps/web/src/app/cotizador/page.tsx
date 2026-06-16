import type { Metadata } from "next";
import { CotizadorGlobal } from "@/components/cotizador/cotizador-global";
import { getVehiculos } from "@/lib/supabase/queries";
import { AGENCIA_DEMO } from "@/data/agencia";

export const metadata: Metadata = {
  title: "Cotizador de financiación",
  description:
    "Simulá la financiación de cualquier auto del catálogo: contado, en cuotas o con anticipo. Resultado al instante y envío directo a WhatsApp.",
};

export default async function CotizadorPage() {
  const vehiculos = await getVehiculos();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Cotizador</h1>
        <p className="mt-3 text-balance text-muted-foreground">
          Elegí un auto y simulá cómo pagarlo: contado, en cuotas o con anticipo +
          cuotas. Los valores son referenciales — te confirmamos las condiciones
          reales por WhatsApp.
        </p>
      </header>
      <CotizadorGlobal vehiculos={vehiculos} agencia={AGENCIA_DEMO} />
    </div>
  );
}
