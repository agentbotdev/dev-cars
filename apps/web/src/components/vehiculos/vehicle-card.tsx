import Link from "next/link";
import { Calendar, Gauge, Fuel, Settings2, MapPin } from "lucide-react";
import { VehicleImage } from "./vehicle-image";
import { FavoriteButton } from "../favoritos/favorite-button";
import { WhatsappButton } from "../whatsapp/whatsapp-button";
import { AGENCIA_DEMO } from "@/data/agencia";
import { mensajeVehiculo } from "@/lib/whatsapp";
import { formatPrecio, formatKm, label, tituloVehiculo } from "@/lib/format";
import type { Vehiculo } from "@/types";

export function VehicleCard({ v }: { v: Vehiculo }) {
  const reservado = v.estado === "reservado";
  return (
    <div className="card-premium group relative flex h-full flex-col overflow-hidden rounded-3xl hover:-translate-y-2 hover:shadow-[0_24px_70px_-20px_rgba(29,92,255,0.4)]">
      <Link href={`/vehiculo/${v.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-b from-white/[0.05] to-transparent">
        <VehicleImage
          src={v.fotos[0]?.url}
          alt={v.fotos[0]?.alt ?? tituloVehiculo(v)}
          modelo={`${v.marca} ${v.modelo}`}
          tipo={v.tipo}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.07]"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {v.destacado && !reservado && (
            <span className="glass rounded-full px-2.5 py-1 text-xs font-medium text-brand">Destacado</span>
          )}
          {reservado && (
            <span className="rounded-full bg-accent-warm px-2.5 py-1 text-xs font-medium text-black">Reservado</span>
          )}
          {v.tipo_operacion === "consignacion" && (
            <span className="glass rounded-full px-2.5 py-1 text-xs font-medium text-foreground">Consignación</span>
          )}
        </div>
      </Link>

      <FavoriteButton vehiculoId={v.id} className="absolute right-3 top-3" />

      <div className="flex flex-1 flex-col p-4">
        <Link href={`/vehiculo/${v.slug}`} className="transition-colors hover:text-brand">
          <h3 className="font-heading text-base font-semibold leading-tight">{v.marca} {v.modelo}</h3>
        </Link>
        <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">{v.version}</p>

        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Calendar className="size-3.5" />{v.anio}</span>
          <span className="flex items-center gap-1.5"><Gauge className="size-3.5" />{formatKm(v.kilometraje)}</span>
          <span className="flex items-center gap-1.5"><Fuel className="size-3.5" />{label(v.combustible)}</span>
          <span className="flex items-center gap-1.5"><Settings2 className="size-3.5" />{label(v.caja)}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className="font-mono text-xl font-semibold tracking-tight">{formatPrecio(v.precio, v.moneda)}</p>
            {v.acepta_permuta && <p className="text-xs text-muted-foreground">Acepta permuta</p>}
          </div>
          <span className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="size-3" />{v.ubicacion}</span>
        </div>

        <div className="mt-4">
          <WhatsappButton
            numero={AGENCIA_DEMO.whatsapp}
            mensaje={mensajeVehiculo(AGENCIA_DEMO, v)}
            label="Consultar"
            size="sm"
            variant="outline"
            fullWidth
          />
        </div>
      </div>
    </div>
  );
}
