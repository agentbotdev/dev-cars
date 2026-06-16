import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VehicleCard } from "@/components/vehiculos/vehicle-card";
import { Tilt } from "@/components/ui/tilt";
import { Reveal } from "@/components/ui/reveal";
import { getDestacados } from "@/data/vehiculos";

export function FeaturedVehicles() {
  const destacados = getDestacados().slice(0, 6);
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-sm font-medium text-brand">Stock destacado</span>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
              Los que más se consultan
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand"
          >
            Ver todo el catálogo
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destacados.map((v, i) => (
          <Reveal key={v.id} delay={(i % 3) * 0.08}>
            <Tilt className="h-full">
              <VehicleCard v={v} />
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
