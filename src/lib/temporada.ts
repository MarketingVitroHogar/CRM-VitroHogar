import { mexicoTodayAsUTCDate } from "./dateOnly";

/** Temporada navideña (solo estética): del 1 al 27 de diciembre, hora de México. Se activa y se quita sola cada año. */
export function esNavidad(ahora: Date = new Date()): boolean {
  const hoy = mexicoTodayAsUTCDate(ahora);
  return hoy.getUTCMonth() === 11 && hoy.getUTCDate() <= 27; // 11 = diciembre
}
