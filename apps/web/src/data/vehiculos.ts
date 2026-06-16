// Stock DEMO (mock) — modelos reales del mercado argentino con fotos de catálogo
// multi-ángulo (imagin.studio CDN) y precios referenciales en pesos (2025).
// ⚠️ Las fotos llevan watermark "IMAGIN" por usar el key demo "img" — con un key
// propio (o las fotos reales de la agencia) se reemplazan. Precios referenciales.
// Cuando se conecte Supabase: estos datos vienen de `vehiculos` + Storage.

import type { Vehiculo, FotoVehiculo } from "@/types";

// Ángulos imagin.studio: 01 front-3/4, 09 lateral, 17/21 traseras-3/4, 23 rear.
const ANGLES = ["01", "09", "17", "21", "23"];

function fotos(make: string, model: string, year: number, nombre: string): FotoVehiculo[] {
  return ANGLES.map((a, i) => ({
    url: `https://cdn.imagin.studio/getImage?customer=img&make=${make}&modelFamily=${model}&modelYear=${year}&angle=${a}&width=1200&fileType=png`,
    alt: `${nombre} — vista ${i + 1}`,
    es_portada: i === 0,
  }));
}

const EQUIP_FULL = { aire_acondicionado: true, abs: true, airbags: true, camara_retroceso: true, pantalla_multimedia: true, bluetooth: true, llantas_aleacion: true, control_crucero: true };
const EQUIP_MED = { aire_acondicionado: true, abs: true, airbags: true, pantalla_multimedia: true, bluetooth: true };
const LEGAL_OK = { titulo_al_dia: true, verificacion_policial: true, deuda_patentes: false, apto_credito: true, unico_dueno: true, service_oficial: true };

export const VEHICULOS_DEMO: Vehiculo[] = [
  {
    id: "v01", slug: "toyota-corolla-xei-2021", marca: "Toyota", modelo: "Corolla", version: "2.0 XEI CVT",
    anio: 2021, tipo: "sedan", tipo_operacion: "venta", estado: "publicado", kilometraje: 52000,
    combustible: "nafta", caja: "cvt", traccion: "4x2", color: "Gris plata", puertas: 4, potencia_hp: 170, cilindrada: "2.0",
    precio: 32000000, moneda: "ARS", acepta_permuta: true, estado_general: "excelente", destacado: true,
    equipamiento: { ...EQUIP_FULL, gps: true }, legal: LEGAL_OK,
    fotos: fotos("toyota", "corolla", 2021, "Toyota Corolla XEI 2021"),
    descripcion: "Corolla XEI CVT impecable, único dueño y service oficial al día. Toyota Safety Sense. La confiabilidad hecha auto.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v02", slug: "volkswagen-amarok-v6-2020", marca: "Volkswagen", modelo: "Amarok", version: "3.0 V6 Highline 4x4 AT",
    anio: 2020, tipo: "pickup", tipo_operacion: "venta", estado: "publicado", kilometraje: 98000,
    combustible: "diesel", caja: "automatica", traccion: "4x4", color: "Plata", puertas: 4, potencia_hp: 258, cilindrada: "3.0 V6",
    precio: 58000000, moneda: "ARS", acepta_permuta: true, estado_general: "muy_bueno", destacado: true,
    equipamiento: { ...EQUIP_FULL, tapizado_cuero: true, sensores_estacionamiento: true }, legal: { ...LEGAL_OK, unico_dueno: false },
    fotos: fotos("volkswagen", "amarok", 2020, "Volkswagen Amarok V6 2020"),
    descripcion: "La reina de las pickups. V6 258 cv, cuero, full. Motor a toda prueba. Financio y permuto.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v03", slug: "volkswagen-gol-trend-2019", marca: "Volkswagen", modelo: "Gol Trend", version: "1.6 Comfortline",
    anio: 2019, tipo: "hatchback", tipo_operacion: "venta", estado: "publicado", kilometraje: 64000,
    combustible: "nafta", caja: "manual", traccion: "4x2", color: "Blanco", puertas: 5, potencia_hp: 101, cilindrada: "1.6",
    precio: 14500000, moneda: "ARS", acepta_permuta: true, estado_general: "muy_bueno", destacado: true,
    equipamiento: EQUIP_MED, legal: LEGAL_OK,
    fotos: fotos("volkswagen", "gol", 2019, "Volkswagen Gol Trend 2019"),
    descripcion: "El líder de los usados. Gol Trend nafta, bajo consumo y repuestos en todos lados. Ideal primer auto o trabajo.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v04", slug: "volkswagen-gol-power-2013", marca: "Volkswagen", modelo: "Gol Power", version: "1.6 Power",
    anio: 2013, tipo: "hatchback", tipo_operacion: "venta", estado: "publicado", kilometraje: 128000,
    combustible: "nafta", caja: "manual", traccion: "4x2", color: "Gris", puertas: 5, potencia_hp: 101, cilindrada: "1.6",
    precio: 9800000, moneda: "ARS", acepta_permuta: true, estado_general: "bueno",
    equipamiento: { aire_acondicionado: true, abs: true, airbags: true }, legal: { ...LEGAL_OK, service_oficial: false },
    fotos: fotos("volkswagen", "gol", 2013, "Volkswagen Gol Power 2013"),
    descripcion: "Gol Power económico y noble. Mantenimiento barato, anda siempre. Excelente entrada al primer auto.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v05", slug: "fiat-cronos-drive-2022", marca: "Fiat", modelo: "Cronos", version: "1.3 Drive",
    anio: 2022, tipo: "sedan", tipo_operacion: "venta", estado: "publicado", kilometraje: 38000,
    combustible: "nafta", caja: "manual", traccion: "4x2", color: "Gris", puertas: 4, potencia_hp: 99, cilindrada: "1.3",
    precio: 19500000, moneda: "ARS", acepta_permuta: true, estado_general: "excelente", destacado: true,
    equipamiento: EQUIP_MED, legal: LEGAL_OK,
    fotos: fotos("fiat", "cronos", 2022, "Fiat Cronos Drive 2022"),
    descripcion: "Cronos Drive con pocos kilómetros, economía total y baúl enorme. Ideal para laburar o familia.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v06", slug: "fiat-argo-drive-2021", marca: "Fiat", modelo: "Argo", version: "1.3 Drive",
    anio: 2021, tipo: "hatchback", tipo_operacion: "venta", estado: "publicado", kilometraje: 47000,
    combustible: "nafta", caja: "manual", traccion: "4x2", color: "Rojo", puertas: 5, potencia_hp: 99, cilindrada: "1.3",
    precio: 17500000, moneda: "ARS", acepta_permuta: true, estado_general: "muy_bueno",
    equipamiento: EQUIP_MED, legal: LEGAL_OK,
    fotos: fotos("fiat", "argo", 2021, "Fiat Argo Drive 2021"),
    descripcion: "Argo Drive ágil y moderno, pantalla táctil y bajo consumo. Perfecto para la ciudad.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v07", slug: "volkswagen-t-cross-comfortline-2021", marca: "Volkswagen", modelo: "T-Cross", version: "1.6 Comfortline AT",
    anio: 2021, tipo: "suv", tipo_operacion: "venta", estado: "publicado", kilometraje: 49000,
    combustible: "nafta", caja: "automatica", traccion: "4x2", color: "Blanco", puertas: 5, potencia_hp: 110, cilindrada: "1.6",
    precio: 29000000, moneda: "ARS", acepta_permuta: true, estado_general: "excelente", destacado: true,
    equipamiento: { ...EQUIP_FULL, gps: true, start_stop: true }, legal: LEGAL_OK,
    fotos: fotos("volkswagen", "t-cross", 2021, "Volkswagen T-Cross 2021"),
    descripcion: "El SUV que todos quieren. T-Cross automática, espaciosa y full. Como nueva.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v08", slug: "toyota-corolla-cross-xei-2022", marca: "Toyota", modelo: "Corolla Cross", version: "2.0 XEI CVT",
    anio: 2022, tipo: "suv", tipo_operacion: "venta", estado: "publicado", kilometraje: 41000,
    combustible: "nafta", caja: "cvt", traccion: "4x2", color: "Gris oscuro", puertas: 5, potencia_hp: 170, cilindrada: "2.0",
    precio: 42000000, moneda: "ARS", acepta_permuta: true, estado_general: "excelente", destacado: true,
    equipamiento: { ...EQUIP_FULL, gps: true, sensores_estacionamiento: true }, legal: LEGAL_OK,
    fotos: fotos("toyota", "corolla-cross", 2022, "Toyota Corolla Cross XEI 2022"),
    descripcion: "Corolla Cross XEI, el SUV de la confiabilidad Toyota. Amplio, seguro y con todo. Impecable.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v09", slug: "volkswagen-vento-2018", marca: "Volkswagen", modelo: "Vento", version: "2.0 TSI Highline",
    anio: 2018, tipo: "sedan", tipo_operacion: "venta", estado: "publicado", kilometraje: 79000,
    combustible: "nafta", caja: "automatica", traccion: "4x2", color: "Negro", puertas: 4, potencia_hp: 211, cilindrada: "2.0 TSI",
    precio: 23000000, moneda: "ARS", acepta_permuta: true, estado_general: "muy_bueno",
    equipamiento: { ...EQUIP_FULL, tapizado_cuero: true, techo_corredizo: true }, legal: LEGAL_OK,
    fotos: fotos("volkswagen", "vento", 2018, "Volkswagen Vento Highline 2018"),
    descripcion: "Vento Highline TSI, sedán premium, cuero y techo. Andar de auto grande. Muy cuidado.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v10", slug: "chevrolet-cruze-premier-2020", marca: "Chevrolet", modelo: "Cruze", version: "1.4 Turbo Premier AT",
    anio: 2020, tipo: "sedan", tipo_operacion: "venta", estado: "publicado", kilometraje: 67000,
    combustible: "nafta", caja: "automatica", traccion: "4x2", color: "Gris grafito", puertas: 4, potencia_hp: 153, cilindrada: "1.4 Turbo",
    precio: 26000000, moneda: "ARS", acepta_permuta: true, estado_general: "muy_bueno",
    equipamiento: { ...EQUIP_FULL, gps: true, tapizado_cuero: true }, legal: LEGAL_OK,
    fotos: fotos("chevrolet", "cruze", 2020, "Chevrolet Cruze Premier 2020"),
    descripcion: "Cruze Premier full, Wi-Fi a bordo y cuero. Sedán amplio y equipado. Excelente para viajar.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v11", slug: "honda-civic-ex-2018", marca: "Honda", modelo: "Civic", version: "2.0 EX CVT",
    anio: 2018, tipo: "sedan", tipo_operacion: "venta", estado: "publicado", kilometraje: 88000,
    combustible: "nafta", caja: "cvt", traccion: "4x2", color: "Blanco", puertas: 4, potencia_hp: 155, cilindrada: "2.0",
    precio: 27000000, moneda: "ARS", acepta_permuta: true, estado_general: "muy_bueno",
    equipamiento: { ...EQUIP_FULL, gps: true, tapizado_cuero: true, techo_corredizo: true }, legal: LEGAL_OK,
    fotos: fotos("honda", "civic", 2018, "Honda Civic EX 2018"),
    descripcion: "Civic EX, diseño deportivo y confiabilidad Honda. Full equipo, techo y cuero. Impecable.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v12", slug: "volkswagen-golf-highline-2018", marca: "Volkswagen", modelo: "Golf", version: "1.4 TSI Highline DSG",
    anio: 2018, tipo: "hatchback", tipo_operacion: "venta", estado: "publicado", kilometraje: 84000,
    combustible: "nafta", caja: "automatica", traccion: "4x2", color: "Gris", puertas: 5, potencia_hp: 150, cilindrada: "1.4 TSI",
    precio: 26500000, moneda: "ARS", acepta_permuta: true, estado_general: "muy_bueno", destacado: true,
    equipamiento: { ...EQUIP_FULL, gps: true, start_stop: true }, legal: LEGAL_OK,
    fotos: fotos("volkswagen", "golf", 2018, "Volkswagen Golf Highline 2018"),
    descripcion: "Golf Highline TSI DSG, el hatch premium alemán. Andar y terminación de otra categoría.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v13", slug: "renault-megane-2017", marca: "Renault", modelo: "Mégane", version: "1.6 Privilège",
    anio: 2017, tipo: "sedan", tipo_operacion: "consignacion", estado: "publicado", kilometraje: 95000,
    combustible: "nafta", caja: "manual", traccion: "4x2", color: "Gris", puertas: 4, potencia_hp: 110, cilindrada: "1.6",
    precio: 15500000, moneda: "ARS", acepta_permuta: false, estado_general: "bueno",
    equipamiento: EQUIP_MED, legal: LEGAL_OK,
    fotos: fotos("renault", "megane", 2017, "Renault Mégane Privilège 2017"),
    descripcion: "Mégane Privilège cómodo y amplio. Tomado en consignación, papeles al día. Buen precio.",
    ubicacion: "Córdoba Capital",
  },
  {
    id: "v14", slug: "volkswagen-bora-2012", marca: "Volkswagen", modelo: "Bora", version: "2.0 Trendline",
    anio: 2012, tipo: "sedan", tipo_operacion: "venta", estado: "reservado", kilometraje: 142000,
    combustible: "nafta", caja: "manual", traccion: "4x2", color: "Negro", puertas: 4, potencia_hp: 115, cilindrada: "2.0",
    precio: 14000000, moneda: "ARS", acepta_permuta: true, estado_general: "bueno",
    equipamiento: { aire_acondicionado: true, abs: true, airbags: true, llantas_aleacion: true }, legal: LEGAL_OK,
    fotos: fotos("volkswagen", "bora", 2012, "Volkswagen Bora Trendline 2012"),
    descripcion: "El clásico Bora, indestructible y elegante. Un sedán que no pasa de moda. Reservado, consultá.",
    ubicacion: "Córdoba Capital",
  },
];

export function getVehiculos(): Vehiculo[] {
  return VEHICULOS_DEMO.filter((v) => v.estado !== "vendido");
}

export function getVehiculoBySlug(slug: string): Vehiculo | undefined {
  return VEHICULOS_DEMO.find((v) => v.slug === slug);
}

export function getDestacados(): Vehiculo[] {
  return VEHICULOS_DEMO.filter((v) => v.destacado && v.estado === "publicado");
}
