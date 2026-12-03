/** La casita acompaña a quien captura leads: aparece solo en algunos momentos del día. Solo decoración. */
export const LEAD_CARGADO_EVENT = "crm:lead-cargado";

export function avisarLeadCargado(leadId: string | undefined): void {
  if (!leadId) return;
  try {
    window.dispatchEvent(new CustomEvent<{ leadId: string }>(LEAD_CARGADO_EVENT, { detail: { leadId } }));
  } catch {
    /* sin ventana (o navegador antiguo): no pasa nada */
  }
}

export type MomentoCaptura = { pose: "saludo" | "contenta" | "camina" | "celebra"; texto: string; fiesta: boolean };

const CADA_CINCO = [
  (n: number) => `¡Ya van ${n} hoy! 💪`,
  (n: number) => `¡Buen ritmo! ${n} leads hoy 🚀`,
  (n: number) => `¡${n} leads y contando! ✨`,
  (n: number) => `¡Excelente, ya son ${n}! 👏`,
];

/**
 * Qué hace la casita con el lead número `n` del día: el primero, cada 5, y festejo en las metas de 25 y 50.
 * En los demás no aparece (si saliera en cada guardado, cansaría).
 */
export function momentoDeCaptura(n: number): MomentoCaptura | null {
  if (!Number.isInteger(n) || n < 1) return null;
  if (n === 1) return { pose: "saludo", texto: "¡Arrancamos! Primer lead del día 👋", fiesta: false };
  if (n === 25) return { pose: "celebra", texto: "¡Meta! 25 leads cargados hoy 🎉", fiesta: true };
  if (n === 50) return { pose: "celebra", texto: "¡Increíble! 50 leads cargados hoy 🏆", fiesta: true };
  if (n % 5 !== 0) return null;
  const turno = n / 5 - 1;
  return { pose: turno % 2 === 0 ? "contenta" : "camina", texto: CADA_CINCO[turno % CADA_CINCO.length](n), fiesta: false };
}
