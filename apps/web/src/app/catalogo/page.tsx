import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchX } from "lucide-react";
import { getVehiculos } from "@/lib/supabase/queries";
import { VehicleCard } from "@/components/vehiculos/vehicle-card";
import { CatalogFilters } from "@/components/vehiculos/catalog-filters";
import { Tilt } from "@/components/ui/tilt";
import { Reveal } from "@/components/ui/reveal";
import type { Vehiculo } from "@/types";

export const metadata: Metadata = {
  title: "Catálogo de usados, 0km y motos",
  description:
    "Explorá nuestro stock de autos usados certificados, 0km y motos. Filtrá por marca, tipo y precio. Consultá por WhatsApp al instante.",
};

type SP = Promise<Record<string, string | undefined>>;

function filtrar(items: Vehiculo[], sp: Record<string, string | undefined>) {
  let r = items;
  const q = sp.q?.toLowerCase().trim();
  if (q) r = r.filter((v) => `${v.marca} ${v.modelo} ${v.version}`.toLowerCase().includes(q));
  if (sp.marca) r = r.filter((v) => v.marca === sp.marca);
  if (sp.tipo) r = r.filter((v) => v.tipo === sp.tipo);
  if (sp.combustible) r = r.filter((v) => v.combustible === sp.combustible);
  if (sp.precio_max) {
    const max = Number(sp.precio_max);
    if (Number.isFinite(max)) r = r.filter((v) => v.precio <= max);
  }
  if (sp.anio_min) {
    const min = Number(sp.anio_min);
    if (Number.isFinite(min)) r = r.filter((v) => v.anio >= min);
  }

  const orden = sp.orden ?? "destacados";
  return [...r].sort((a, b) => {
    switch (orden) {
      case "precio_asc": return a.precio - b.precio;
      case "precio_desc": return b.precio - a.precio;
      case "anio_desc": return b.anio - a.anio;
      case "km_asc": return a.kilometraje - b.kilometraje;
      default: return Number(b.destacado ?? false) - Number(a.destacado ?? false);
    }
  });
}

export default async function CatalogoPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const todos = await getVehiculos();
  const items = filtrar(todos, sp);
  const marcas = [...new Set(todos.map((v) => v.marca))].sort();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Catálogo</h1>
        <p className="mt-2 text-muted-foreground">
          {items.length} {items.length === 1 ? "vehículo disponible" : "vehículos disponibles"}
        </p>
      </header>

      <Suspense fallback={<div className="h-16 rounded-2xl border border-border bg-card" />}>
        <CatalogFilters marcas={marcas} />
      </Suspense>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <SearchX className="size-12 text-muted-foreground/40" />
          <p className="text-lg font-medium">No encontramos vehículos con esos filtros</p>
          <p className="text-sm text-muted-foreground">Probá ampliando la búsqueda o limpiando los filtros.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((v, i) => (
            <Reveal key={v.id} delay={(i % 3) * 0.06}>
              <Tilt className="h-full">
                <VehicleCard v={v} />
              </Tilt>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
