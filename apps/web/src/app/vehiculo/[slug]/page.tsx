import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar, Gauge, Fuel, Settings2, Cog, Palette, DoorOpen, Zap, Car as CarIcon,
  ChevronLeft, Check, ShieldCheck, MapPin,
} from "lucide-react";
import { getVehiculoBySlug } from "@/lib/supabase/queries";
import { VEHICULOS_DEMO } from "@/data/vehiculos";
import { AGENCIA_DEMO } from "@/data/agencia";
import { VehicleGallery } from "@/components/vehiculos/vehicle-gallery";
import { Cotizador } from "@/components/cotizador/cotizador";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { FavoriteButton } from "@/components/favoritos/favorite-button";
import { Badge } from "@/components/ui/badge";
import { mensajeVehiculo } from "@/lib/whatsapp";
import { formatPrecio, formatKm, label, tituloVehiculo } from "@/lib/format";

export function generateStaticParams() {
  return VEHICULOS_DEMO.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const v = await getVehiculoBySlug(slug);
  if (!v) return { title: "Vehículo no encontrado" };
  const titulo = tituloVehiculo(v);
  const desc = `${v.descripcion} ${formatPrecio(v.precio, v.moneda)}.`;
  return {
    title: `${titulo} — ${formatPrecio(v.precio, v.moneda)}`,
    description: desc,
    openGraph: {
      title: `${titulo} · ${AGENCIA_DEMO.nombre}`,
      description: desc,
      type: "website",
      images: v.fotos[0]?.url
        ? [{ url: v.fotos[0].url, width: 1200, height: 900, alt: titulo }]
        : [],
    },
  };
}

const EQUIP: Record<string, string> = {
  aire_acondicionado: "Aire acondicionado", abs: "ABS", airbags: "Airbags",
  tapizado_cuero: "Tapizado de cuero", techo_corredizo: "Techo corredizo",
  camara_retroceso: "Cámara de retroceso", sensores_estacionamiento: "Sensores de estacionamiento",
  bluetooth: "Bluetooth", gps: "GPS", pantalla_multimedia: "Pantalla multimedia",
  llantas_aleacion: "Llantas de aleación", control_crucero: "Control crucero", start_stop: "Start/Stop",
};

export default async function VehiculoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const v = await getVehiculoBySlug(slug);
  if (!v) notFound();

  const titulo = tituloVehiculo(v);
  const specs = [
    { icon: Calendar, label: "Año", value: String(v.anio) },
    { icon: Gauge, label: "Kilometraje", value: formatKm(v.kilometraje) },
    { icon: Fuel, label: "Combustible", value: label(v.combustible) },
    { icon: Settings2, label: "Caja", value: label(v.caja) },
    ...(v.traccion ? [{ icon: Cog, label: "Tracción", value: label(v.traccion) }] : []),
    { icon: Palette, label: "Color", value: v.color },
    ...(v.puertas ? [{ icon: DoorOpen, label: "Puertas", value: String(v.puertas) }] : []),
    ...(v.potencia_hp ? [{ icon: Zap, label: "Potencia", value: `${v.potencia_hp} cv` }] : []),
    { icon: CarIcon, label: "Tipo", value: label(v.tipo) },
  ];
  const equipamiento = Object.entries(v.equipamiento).filter(([, on]) => on).map(([k]) => EQUIP[k]).filter(Boolean);
  const legal = [
    v.legal.titulo_al_dia && "Título al día",
    v.legal.verificacion_policial && "Verificación policial hecha",
    v.legal.deuda_patentes === false && "Sin deuda de patentes",
    v.legal.apto_credito && "Apto crédito",
    v.legal.unico_dueno && "Único dueño",
    v.legal.service_oficial && "Service oficial",
  ].filter(Boolean) as string[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: titulo,
    brand: { "@type": "Brand", name: v.marca },
    model: v.modelo,
    vehicleModelDate: v.anio,
    color: v.color,
    fuelType: v.combustible,
    mileageFromOdometer: { "@type": "QuantitativeValue", value: v.kilometraje, unitCode: "KMT" },
    image: v.fotos.map((f) => f.url),
    description: v.descripcion,
    offers: { "@type": "Offer", price: v.precio, priceCurrency: v.moneda, availability: "https://schema.org/InStock" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/catalogo" className="mb-5 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4" /> Volver al catálogo
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        {/* Columna izquierda */}
        <div>
          <VehicleGallery vehiculo={v} />

          <div className="mt-8">
            <h2 className="text-lg font-semibold">Ficha técnica</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {specs.map((s) => (
                <div key={s.label} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <s.icon className="size-5 shrink-0 text-brand" />
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{s.label}</dt>
                    <dd className="truncate text-sm font-medium">{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {legal.length > 0 && (
            <div className="mt-8 rounded-2xl border border-success/30 bg-success/5 p-5">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <ShieldCheck className="size-5 text-success" /> Confianza y papeles
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {legal.map((l) => (
                  <li key={l} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 shrink-0 text-success" /> {l}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {equipamiento.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold">Equipamiento</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {equipamiento.map((e) => (
                  <li key={e} className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-sm">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-lg font-semibold">Descripción</h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{v.descripcion}</p>
          </div>
        </div>

        {/* Columna derecha (sticky) */}
        <aside className="lg:sticky lg:top-20 lg:h-fit">
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-wrap gap-1.5">
              {v.estado === "reservado" && <Badge className="bg-accent-warm text-black hover:bg-accent-warm">Reservado</Badge>}
              {v.tipo_operacion === "consignacion" && <Badge variant="secondary">Consignación</Badge>}
              {v.acepta_permuta && <Badge variant="secondary">Acepta permuta</Badge>}
            </div>
            <h1 className="mt-3 font-heading text-2xl font-semibold leading-tight">{titulo}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" /> {v.ubicacion}
            </p>
            <p className="mt-4 font-mono text-3xl font-semibold text-brand">{formatPrecio(v.precio, v.moneda)}</p>

            <div className="mt-5 flex items-center gap-2">
              <WhatsappButton
                numero={AGENCIA_DEMO.whatsapp}
                mensaje={mensajeVehiculo(AGENCIA_DEMO, v)}
                label="Consultar por WhatsApp"
                size="lg"
                fullWidth
              />
              <FavoriteButton vehiculoId={v.id} variant="inline" />
            </div>
          </div>

          <div className="mt-5">
            <Cotizador vehiculo={v} agencia={AGENCIA_DEMO} />
          </div>
        </aside>
      </div>
    </div>
  );
}
