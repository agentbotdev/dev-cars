import type { FotoVehiculo } from "@/types";

// Genera las URLs de fotos (imagin.studio CDN) a partir de marca/modelo/año.
// Se usa tanto en el mock como al mapear filas de Supabase, así NO guardamos
// URLs largas en la DB: la base guarda el auto, el front arma las fotos.
// ⚠️ key demo "img" tiene watermark. Con key propio o fotos reales (Storage) se reemplaza.

const ANGLES = ["01", "09", "17", "21", "23"];

const MAKE_MAP: Record<string, string> = {
  volkswagen: "volkswagen", toyota: "toyota", fiat: "fiat",
  chevrolet: "chevrolet", honda: "honda", renault: "renault", ford: "ford",
};

const MODEL_MAP: Record<string, string> = {
  "gol trend": "gol", "gol power": "gol", "corolla cross": "corolla-cross",
  "t-cross": "t-cross", "mégane": "megane", megane: "megane",
  corolla: "corolla", amarok: "amarok", cronos: "cronos", argo: "argo",
  vento: "vento", cruze: "cruze", civic: "civic", golf: "golf", bora: "bora",
};

export function imaginFotos(
  marca: string,
  modelo: string,
  anio: number,
  nombre?: string,
): FotoVehiculo[] {
  const make = MAKE_MAP[marca.toLowerCase()] ?? marca.toLowerCase();
  const model =
    MODEL_MAP[modelo.toLowerCase()] ?? modelo.toLowerCase().replace(/\s+/g, "-");
  const label = nombre ?? `${marca} ${modelo} ${anio}`;
  return ANGLES.map((a, i) => ({
    url: `https://cdn.imagin.studio/getImage?customer=img&make=${make}&modelFamily=${model}&modelYear=${anio}&angle=${a}&width=1200&fileType=png`,
    alt: `${label} — vista ${i + 1}`,
    es_portada: i === 0,
  }));
}
