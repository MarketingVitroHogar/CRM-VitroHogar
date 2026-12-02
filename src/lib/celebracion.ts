/** Aviso visual de "venta registrada" (la casita celebra). Solo decoración: no guarda ni cambia nada. */
export const VENTA_EVENT = "crm:venta-registrada";

export type VentaRegistrada = { nombre: string; leadId?: string };

export function celebrarVenta(nombre: string, leadId?: string): void {
  try {
    window.dispatchEvent(new CustomEvent<VentaRegistrada>(VENTA_EVENT, { detail: { nombre, leadId } }));
  } catch {
    /* sin ventana (o navegador antiguo): no pasa nada */
  }
}

/** «¡Tu 3ª venta del mes!» (asesor) · «3ª venta del mes de Karen» (gerente/coordinación) · «… en Colón» (sin asesor). */
export function fraseVentaDelMes(n: number, de: { propia: boolean; asesor: string | null; sucursal: string }): string | null {
  if (n < 1) return null;
  const cual = n === 1 ? "primera" : `${n}ª`;
  if (de.propia) return `¡Tu ${cual} venta del mes!`;
  const quien = de.asesor ? `de ${de.asesor.trim().split(/\s+/)[0]}` : `en ${de.sucursal}`;
  return `${n === 1 ? "Primera" : cual} venta del mes ${quien}`;
}
