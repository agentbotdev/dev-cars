"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { useFavorites, useHydratedFavorites } from "./favorites-store";
import { VEHICULOS_DEMO } from "@/data/vehiculos";
import { AGENCIA_DEMO } from "@/data/agencia";
import { mensajeFavoritos } from "@/lib/whatsapp";
import { WhatsappButton } from "../whatsapp/whatsapp-button";
import { VehicleImage } from "../vehiculos/vehicle-image";
import { formatPrecio, tituloVehiculo } from "@/lib/format";

export function FavoritesSheet() {
  const { ids } = useHydratedFavorites();
  const remove = useFavorites((s) => s.remove);
  const favs = VEHICULOS_DEMO.filter((v) => ids.includes(v.id));

  return (
    <Sheet>
      {/* Base UI: el Trigger YA es un <button>, no se anida otro */}
      <SheetTrigger
        aria-label="Ver favoritos"
        className="relative inline-flex size-10 items-center justify-center rounded-full hover:bg-secondary"
      >
        <Heart className="size-5" />
        {favs.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-brand text-[11px] font-medium text-brand-foreground">
            {favs.length}
          </span>
        )}
      </SheetTrigger>

      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="flex items-center gap-2">
            <Heart className="size-5 text-brand" />
            Mis favoritos {favs.length > 0 && `(${favs.length})`}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-4">
          {favs.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <Heart className="size-10 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                Todavía no guardaste ningún auto.
                <br />
                Tocá el corazón en los que te gusten.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {favs.map((v) => (
                <li
                  key={v.id}
                  className="flex gap-3 rounded-xl border border-border p-2"
                >
                  <Link
                    href={`/vehiculo/${v.slug}`}
                    className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-muted"
                  >
                    <VehicleImage
                      src={v.fotos[0]?.url}
                      alt={v.fotos[0]?.alt ?? v.modelo}
                      modelo={v.modelo}
                      tipo={v.tipo}
                      sizes="96px"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <Link
                      href={`/vehiculo/${v.slug}`}
                      className="truncate text-sm font-medium hover:text-brand"
                    >
                      {tituloVehiculo(v)}
                    </Link>
                    <span className="font-mono text-sm text-brand">
                      {formatPrecio(v.precio, v.moneda)}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="Quitar"
                    onClick={() => remove(v.id)}
                    className="self-center rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {favs.length > 0 && (
          <SheetFooter className="border-t">
            <WhatsappButton
              numero={AGENCIA_DEMO.whatsapp}
              mensaje={mensajeFavoritos(AGENCIA_DEMO, favs)}
              label={`Consultar ${favs.length} ${favs.length === 1 ? "auto" : "autos"} por WhatsApp`}
              size="lg"
              fullWidth
            />
            <p className="text-center text-xs text-muted-foreground">
              Te llevamos al WhatsApp con todos tus favoritos cargados.
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
