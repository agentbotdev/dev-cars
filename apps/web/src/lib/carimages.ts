import { cache } from "react";
import type { FotoVehiculo } from "@/types";

// CarImages (carimagesapi.com) — fotos de catálogo por marca/modelo/año.
// Verificado (16/06): cobertura AR total, fondo TRANSPARENTE (webp). 1 foto por modelo
// (NO multi-ángulo → el 360 va con otra fuente). ⚠️ El tier free estampa watermark
// "carimagesapi.com"; aceptado para la demo (se reemplaza con fotos reales de Storage
// o plan pago en el piloto).
//
// La URL devuelta es FIRMADA (HMAC + expires ~6h): por eso se regenera server-side con
// revalidate < expiry y NUNCA se hornea fija en build ni se guarda en la DB.

const ENDPOINT = "https://carimagesapi.com/api/v1/signed-url";

/**
 * Pide la signed URL a CarImages. Memoizada por args dentro del render (React cache)
 * y cacheada 1h entre requests (next.revalidate) — la firma vive ~6h, así nunca vence.
 * Devuelve null si no hay key o si la API falla (el caller hace fallback).
 */
export const carImageUrl = cache(async function carImageUrl(
  marca: string,
  modelo: string,
  anio: number,
  width = 1000,
): Promise<string | null> {
  const key = process.env.NEXT_PUBLIC_CARIMAGES_KEY;
  if (!key) return null;
  // encodeURIComponent (no URLSearchParams) para mandar %20 en "Gol Trend" — verificado así.
  const qs =
    `api_key=${key}&make=${encodeURIComponent(marca)}` +
    `&model=${encodeURIComponent(modelo)}&year=${anio}&width=${width}`;
  try {
    const res = await fetch(`${ENDPOINT}?${qs}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = (await res.json()) as { url?: string };
    return data.url ?? null;
  } catch {
    return null;
  }
});

/** Fotos (1) para un vehículo vía CarImages. [] si no está disponible (caller hace fallback). */
export async function carImageFotos(
  marca: string,
  modelo: string,
  anio: number,
  nombre?: string,
): Promise<FotoVehiculo[]> {
  const url = await carImageUrl(marca, modelo, anio);
  if (!url) return [];
  return [{ url, alt: nombre ?? `${marca} ${modelo} ${anio}`, es_portada: true }];
}

/** True si hay key de CarImages configurada (env). */
export function carImagesHabilitado(): boolean {
  return !!process.env.NEXT_PUBLIC_CARIMAGES_KEY;
}

/**
 * Src SÍNCRONO para next/image → apunta a nuestra route /api/car-image, que firma
 * on-demand al cargar la imagen. Así el render del catálogo/ficha NO bloquea esperando
 * los fetches firmados (TTFB rápido). La firma se resuelve por imagen, en paralelo.
 */
export function carImageSrc(marca: string, modelo: string, anio: number, width = 1200): string {
  const qs =
    `make=${encodeURIComponent(marca)}&model=${encodeURIComponent(modelo)}` +
    `&year=${anio}&w=${width}`;
  return `/api/car-image?${qs}`;
}
