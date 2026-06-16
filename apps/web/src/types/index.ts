// Tipos del dominio AgentBot Autos — Caballito de Troya (catálogo público).
// Derivados del modelo de datos (docs/05-modelo-de-datos.md). Acotados a lo que
// la web pública necesita. Cuando se conecte Supabase, estos tipos se reemplazan
// por los generados con `supabase gen types` (una sola fuente de verdad: la DB).

export type TipoVehiculo =
  | "sedan"
  | "hatchback"
  | "suv"
  | "pickup"
  | "coupe"
  | "utilitario"
  | "furgon"
  | "moto";

export type TipoOperacion = "venta" | "permuta" | "consignacion";

export type EstadoVehiculo =
  | "publicado"
  | "reservado"
  | "senado"
  | "vendido"
  | "en_prep"
  | "pausado";

export type Combustible = "nafta" | "diesel" | "gnc" | "hibrido" | "electrico";
export type Caja = "manual" | "automatica" | "cvt";
export type Traccion = "4x2" | "4x4" | "awd";
export type EstadoGeneral = "excelente" | "muy_bueno" | "bueno" | "regular";

/** Equipamiento del vehículo (booleans, estructura reusada de amenities). */
export interface Equipamiento {
  aire_acondicionado?: boolean;
  abs?: boolean;
  airbags?: boolean;
  tapizado_cuero?: boolean;
  techo_corredizo?: boolean;
  camara_retroceso?: boolean;
  sensores_estacionamiento?: boolean;
  bluetooth?: boolean;
  gps?: boolean;
  pantalla_multimedia?: boolean;
  llantas_aleacion?: boolean;
  control_crucero?: boolean;
  start_stop?: boolean;
}

/** Estado legal / certificaciones que generan confianza (clave en usados). */
export interface EstadoLegal {
  titulo_al_dia?: boolean;
  verificacion_policial?: boolean;
  deuda_patentes?: boolean;
  apto_credito?: boolean;
  unico_dueno?: boolean;
  service_oficial?: boolean;
}

export interface FotoVehiculo {
  url: string;
  alt: string;
  es_portada?: boolean;
}

/** Entidad central del catálogo. Mapea la tabla `vehiculos` (doc 05). */
export interface Vehiculo {
  id: string;
  slug: string; // URL indexable: /vehiculo/{slug}
  marca: string;
  modelo: string;
  version: string;
  anio: number;
  tipo: TipoVehiculo;
  tipo_operacion: TipoOperacion;
  estado: EstadoVehiculo;

  // Mecánica
  kilometraje: number;
  combustible: Combustible;
  caja: Caja;
  traccion?: Traccion;
  color: string;
  puertas?: number;
  potencia_hp?: number;
  cilindrada?: string;

  // Precio (nunca exponer precio_costo en el público)
  precio: number;
  moneda: "USD" | "ARS";
  acepta_permuta: boolean;

  // Estado y confianza
  estado_general: EstadoGeneral;
  equipamiento: Equipamiento;
  legal: EstadoLegal;
  destacado?: boolean;

  // Media
  fotos: FotoVehiculo[];
  tour_360_url?: string;
  video_url?: string;

  // Comercial / descripción
  descripcion: string;
  ubicacion: string; // sucursal / ciudad
}

/** Configuración de financiación de la agencia (valores referenciales). */
export interface PlanFinanciacion {
  id: string;
  nombre: string; // ej. "Crédito prendario", "Plan 12 cuotas"
  entidad: string;
  cuotas: number[]; // opciones de cantidad de cuotas
  tasa_anual: number; // TNA referencial (decimal: 0.49 = 49%)
  anticipo_min_pct: number; // % mínimo de anticipo (0.30 = 30%)
}

export interface BrandColors {
  brand: string; // color principal de la agencia (hex)
  brandForeground: string; // texto sobre el brand
  accent: string; // acento secundario (hex)
}

/** El tenant: la agencia. Mapea la tabla `agencias` (doc 05). */
export interface Agencia {
  id: string;
  slug: string;
  nombre: string;
  tagline: string;
  logoTexto: string; // marca tipográfica (mock sin logo cargado)
  colores: BrandColors;
  whatsapp: string; // E.164 sin "+", ej. 5493510000000
  email: string;
  direccion: string;
  ciudad: string;
  horario: string;
  redes: { instagram?: string; facebook?: string };
  financiacion: PlanFinanciacion[];
  anios_experiencia: number;
  autos_vendidos: number;
}

/** Resultado de una cotización (mapea `cotizaciones`, doc 05). */
export interface Cotizacion {
  modalidad: "contado" | "cuotas" | "mixto";
  precioVehiculo: number;
  anticipo: number;
  montoFinanciar: number;
  cantidadCuotas: number;
  tasaAnual: number;
  montoCuota: number;
  totalFinanciado: number;
  plan: string;
}

/** Item de favoritos (mapea `favoritos`, doc 05 — sin login, por session). */
export interface Favorito {
  vehiculoId: string;
}
