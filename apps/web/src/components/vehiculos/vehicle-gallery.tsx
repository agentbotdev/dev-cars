"use client";

import { useState } from "react";
import { Rotate3d } from "lucide-react";
import { VehicleImage } from "./vehicle-image";
import { cn } from "@/lib/utils";
import { tituloVehiculo } from "@/lib/format";
import type { Vehiculo } from "@/types";

export function VehicleGallery({ vehiculo }: { vehiculo: Vehiculo }) {
  const [active, setActive] = useState(0);
  const fotos = vehiculo.fotos.length
    ? vehiculo.fotos
    : [{ url: "", alt: vehiculo.modelo, es_portada: true }];

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted">
        <VehicleImage
          src={fotos[active]?.url}
          alt={fotos[active]?.alt ?? tituloVehiculo(vehiculo)}
          modelo={`${vehiculo.marca} ${vehiculo.modelo}`}
          tipo={vehiculo.tipo}
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
        />
        {vehiculo.tour_360_url && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white">
            <Rotate3d className="size-4" /> Recorrido 360°
          </span>
        )}
      </div>

      {fotos.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
          {fotos.map((f, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ver foto ${i + 1}`}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-lg border bg-muted transition",
                i === active ? "border-brand ring-2 ring-brand/40" : "border-border hover:border-brand/50",
              )}
            >
              <VehicleImage
                src={f.url}
                alt={f.alt}
                modelo={vehiculo.modelo}
                tipo={vehiculo.tipo}
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
