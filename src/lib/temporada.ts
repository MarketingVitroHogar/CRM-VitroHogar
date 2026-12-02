import { mexicoTodayAsUTCDate } from "./dateOnly";

/** Temporadas decorativas (solo estética). Se activan y se quitan solas cada año, con la fecha de México. */
export type Temporada = "navidad" | "anionuevo";

/**
 * - Navidad: del 1 al 27 de diciembre.
 * - Año Nuevo: del 31 de diciembre al 8 de enero.
 * - El resto del año (incluido del 28 al 30 de diciembre): sin adornos.
 */
export function temporadaDe(ahora: Date = new Date()): Temporada | null {
  const hoy = mexicoTodayAsUTCDate(ahora);
  const mes = hoy.getUTCMonth(); // 0 = enero, 11 = diciembre
  const dia = hoy.getUTCDate();
  if (mes === 11 && dia <= 27) return "navidad";
  if ((mes === 11 && dia === 31) || (mes === 0 && dia <= 8)) return "anionuevo";
  return null;
}

/** El año que se está festejando: en diciembre, el que viene; en enero, el que empezó. */
export function anioQueSeFesteja(ahora: Date = new Date()): number {
  const hoy = mexicoTodayAsUTCDate(ahora);
  return hoy.getUTCMonth() === 11 ? hoy.getUTCFullYear() + 1 : hoy.getUTCFullYear();
}
