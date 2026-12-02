/** Aviso visual de "venta registrada" (la casita celebra). Solo decoración: no guarda ni cambia nada. */
export const VENTA_EVENT = "crm:venta-registrada";

export function celebrarVenta(nombre: string): void {
  try {
    window.dispatchEvent(new CustomEvent(VENTA_EVENT, { detail: { nombre } }));
  } catch {
    /* sin ventana (o navegador antiguo): no pasa nada */
  }
}
