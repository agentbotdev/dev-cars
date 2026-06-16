// Generador de links de WhatsApp con mensaje precargado (wa.me).
// La tesis del Caballito: el cliente llega al WhatsApp del vendedor con TODA
// la info ya cargada. Cero fricción, cero "contame de nuevo".

import type { Agencia, Vehiculo, Cotizacion } from "@/types";
import { tituloVehiculo, formatPrecio } from "@/lib/format";

/** Construye el link oficial de WhatsApp con el texto urlencodeado. */
export function waLink(numero: string, mensaje: string) {
  const num = numero.replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(mensaje)}`;
}

function urlVehiculo(agencia: Agencia, v: Vehiculo) {
  return `https://${agencia.slug}.com/vehiculo/${v.slug}`;
}

/** Mensaje genérico (header, hero, flotante). */
export function mensajeGeneral(agencia: Agencia) {
  return `¡Hola ${agencia.nombre}! Estoy mirando la web y quiero que me asesoren. 🚗`;
}

/** Mensaje contextual de una unidad (card, ficha). */
export function mensajeVehiculo(agencia: Agencia, v: Vehiculo) {
  return (
    `¡Hola ${agencia.nombre}! Me interesa el *${tituloVehiculo(v)}* ` +
    `(${formatPrecio(v.precio, v.moneda)}) que vi en la web.\n` +
    `${urlVehiculo(agencia, v)}\n\n¿Sigue disponible?`
  );
}

/** Mensaje con TODOS los autos guardados en favoritos. */
export function mensajeFavoritos(agencia: Agencia, vehiculos: Vehiculo[]) {
  if (vehiculos.length === 0) return mensajeGeneral(agencia);
  const lista = vehiculos
    .map(
      (v, i) =>
        `${i + 1}. ${tituloVehiculo(v)} — ${formatPrecio(v.precio, v.moneda)}\n   ${urlVehiculo(agencia, v)}`,
    )
    .join("\n");
  return (
    `¡Hola ${agencia.nombre}! Guardé estos autos de la web y me gustaría que me asesoren 👇\n\n` +
    `${lista}\n\n¿Cuál me conviene según mi presupuesto?`
  );
}

/** Mensaje con una cotización armada (lo manda desde el cotizador). */
export function mensajeCotizacion(
  agencia: Agencia,
  v: Vehiculo,
  c: Cotizacion,
) {
  if (c.modalidad === "contado") {
    return (
      `¡Hola ${agencia.nombre}! Quiero el *${tituloVehiculo(v)}* en contado ` +
      `(${formatPrecio(c.precioVehiculo, v.moneda)}). ¿Hacemos número?`
    );
  }
  return (
    `¡Hola ${agencia.nombre}! Armé esta cotización del *${tituloVehiculo(v)}* en la web:\n\n` +
    `• Anticipo: ${formatPrecio(c.anticipo, v.moneda)}\n` +
    `• ${c.cantidadCuotas} cuotas de ${formatPrecio(c.montoCuota, v.moneda)}\n` +
    `• Plan: ${c.plan}\n\n` +
    `(Valores referenciales) ¿Me confirman las condiciones reales?`
  );
}
