// Helpers de formato (es-AR). Números y moneda al estilo argentino.

const monedaFmt = {
  USD: new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }),
  ARS: new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }),
};

export function formatPrecio(monto: number, moneda: "USD" | "ARS" = "USD") {
  return monedaFmt[moneda].format(Math.round(monto));
}

const numFmt = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });

export function formatKm(km: number) {
  return `${numFmt.format(km)} km`;
}

export function formatNumero(n: number) {
  return numFmt.format(Math.round(n));
}

/** "Toyota Hilux SRX 2021" → para títulos y mensajes. */
export function tituloVehiculo(v: {
  marca: string;
  modelo: string;
  version?: string;
  anio: number;
}) {
  return [v.marca, v.modelo, v.version, v.anio].filter(Boolean).join(" ");
}

const LABELS: Record<string, string> = {
  nafta: "Nafta",
  diesel: "Diésel",
  gnc: "GNC",
  hibrido: "Híbrido",
  electrico: "Eléctrico",
  manual: "Manual",
  automatica: "Automática",
  cvt: "CVT",
  "4x2": "4x2",
  "4x4": "4x4",
  awd: "AWD",
  excelente: "Excelente",
  muy_bueno: "Muy bueno",
  bueno: "Bueno",
  regular: "Regular",
  sedan: "Sedán",
  hatchback: "Hatchback",
  suv: "SUV",
  pickup: "Pickup",
  coupe: "Coupé",
  utilitario: "Utilitario",
  furgon: "Furgón",
  moto: "Moto",
  venta: "Venta",
  permuta: "Permuta",
  consignacion: "Consignación",
};

export function label(key: string) {
  return LABELS[key] ?? key;
}
