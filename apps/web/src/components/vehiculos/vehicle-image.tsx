"use client";

import Image from "next/image";
import { useState } from "react";
import { Car, Truck, Bike } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TipoVehiculo } from "@/types";

// Imagen de vehículo con fallback premium: si la foto no carga, muestra un
// bloque con el color de marca + ícono + modelo (nunca se ve "rota").

function iconFor(tipo?: TipoVehiculo) {
  if (tipo === "moto") return Bike;
  if (tipo === "pickup" || tipo === "furgon" || tipo === "utilitario") return Truck;
  return Car;
}

interface VehicleImageProps {
  src?: string;
  alt: string;
  modelo: string;
  tipo?: TipoVehiculo;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function VehicleImage({
  src,
  alt,
  modelo,
  tipo,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority,
  className,
}: VehicleImageProps) {
  const [failed, setFailed] = useState(false);
  const Icon = iconFor(tipo);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-3",
          "bg-gradient-to-br from-brand/90 to-brand text-brand-foreground",
          className,
        )}
      >
        <Icon className="size-12 opacity-90" />
        <span className="px-4 text-center text-sm font-medium opacity-90">
          {modelo}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
