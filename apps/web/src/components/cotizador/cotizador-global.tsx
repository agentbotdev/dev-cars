"use client";

import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Cotizador } from "./cotizador";
import { tituloVehiculo, formatPrecio } from "@/lib/format";
import type { Vehiculo, Agencia } from "@/types";

export function CotizadorGlobal({
  vehiculos,
  agencia,
}: {
  vehiculos: Vehiculo[];
  agencia: Agencia;
}) {
  const [id, setId] = useState(vehiculos[0]?.id);
  const v = vehiculos.find((x) => x.id === id) ?? vehiculos[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <label className="mb-2 block text-sm font-medium">Elegí un vehículo</label>
        <Select value={id} onValueChange={(val) => setId(String(val))}>
          <SelectTrigger className="w-full">
            <SelectValue>
              {(val) => {
                const x = vehiculos.find((z) => z.id === val);
                return x ? tituloVehiculo(x) : "Elegí un auto";
              }}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {vehiculos.map((x) => (
              <SelectItem key={x.id} value={x.id}>
                {tituloVehiculo(x)} — {formatPrecio(x.precio, x.moneda)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {v && (
          <div className="mt-5 rounded-xl bg-secondary/50 p-4">
            <p className="text-sm text-muted-foreground">Vehículo seleccionado</p>
            <p className="mt-1 font-heading text-lg font-semibold">{tituloVehiculo(v)}</p>
            <p className="font-mono text-2xl font-semibold text-brand">
              {formatPrecio(v.precio, v.moneda)}
            </p>
          </div>
        )}
      </div>

      {v && <Cotizador vehiculo={v} agencia={agencia} />}
    </div>
  );
}
