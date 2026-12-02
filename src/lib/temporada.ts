import { mexicoTodayAsUTCDate } from "./dateOnly";

/** Temporada navideña (solo estética): del 1 de diciembre al 7 de enero, hora de México. Se activa y se quita sola cada año. */
export function esNavidad(ahora: Date = new Date()): boolean {
  const hoy = mexicoTodayAsUTCDate(ahora);
  const mes = hoy.getUTCMonth(); // 0 = enero, 11 = diciembre
  return mes === 11 || (mes === 0 && hoy.getUTCDate() <= 7);
}
