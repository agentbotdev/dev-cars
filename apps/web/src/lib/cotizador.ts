// Motor de financiación (sistema francés: cuota fija).
// Valores referenciales — las tasas/entidades las configura cada agencia
// (agencias.config). Documentado como pendiente T-6 en PENDIENTES.

import type { PlanFinanciacion, Cotizacion, Vehiculo } from "@/types";

/**
 * Cuota mensual por sistema francés.
 * cuota = P · i / (1 − (1 + i)^−n)
 * donde i = tasa mensual (TNA / 12) y n = cantidad de cuotas.
 */
export function calcularCuota(
  montoFinanciar: number,
  tasaAnual: number,
  cuotas: number,
): number {
  if (montoFinanciar <= 0 || cuotas <= 0) return 0;
  const i = tasaAnual / 12;
  if (i === 0) return montoFinanciar / cuotas;
  const factor = Math.pow(1 + i, -cuotas);
  return (montoFinanciar * i) / (1 - factor);
}

interface CotizarParams {
  vehiculo: Pick<Vehiculo, "precio" | "moneda">;
  modalidad: "contado" | "cuotas" | "mixto";
  plan: PlanFinanciacion;
  /** Monto de anticipo en la moneda del vehículo (para "cuotas" y "mixto"). */
  anticipo: number;
  cantidadCuotas: number;
}

/** Arma una cotización completa y consistente a partir de los parámetros. */
export function cotizar({
  vehiculo,
  modalidad,
  plan,
  anticipo,
  cantidadCuotas,
}: CotizarParams): Cotizacion {
  const precio = vehiculo.precio;

  if (modalidad === "contado") {
    return {
      modalidad,
      precioVehiculo: precio,
      anticipo: precio,
      montoFinanciar: 0,
      cantidadCuotas: 0,
      tasaAnual: 0,
      montoCuota: 0,
      totalFinanciado: precio,
      plan: "Contado",
    };
  }

  const anticipoClamp = Math.min(Math.max(anticipo, 0), precio);
  const montoFinanciar = precio - anticipoClamp;
  const montoCuota = calcularCuota(montoFinanciar, plan.tasa_anual, cantidadCuotas);
  const totalCuotas = montoCuota * cantidadCuotas;

  return {
    modalidad,
    precioVehiculo: precio,
    anticipo: anticipoClamp,
    montoFinanciar,
    cantidadCuotas,
    tasaAnual: plan.tasa_anual,
    montoCuota,
    totalFinanciado: anticipoClamp + totalCuotas,
    plan: `${plan.nombre} · ${plan.entidad}`,
  };
}

/** Anticipo mínimo en monto absoluto para un plan dado. */
export function anticipoMinimo(precio: number, plan: PlanFinanciacion) {
  return Math.round(precio * plan.anticipo_min_pct);
}
