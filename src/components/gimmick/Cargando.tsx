import clsx from "clsx";
import { Casita } from "./Casita";

/**
 * La casita camina mientras algo carga. Aparece solo si la espera pasa de un instante (ver .cargando-casita), para que en
 * las cargas rápidas no parpadee nada.
 */
export function Cargando({ texto = "Cargando…", className }: { texto?: string; className?: string }) {
  return (
    <div role="status" className={clsx("cargando-casita flex flex-col items-center gap-1 py-8", className)}>
      <Casita pose="camina" className="h-28" />
      <p className="text-sm font-medium text-slate-500">{texto}</p>
    </div>
  );
}
