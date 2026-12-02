import clsx from "clsx";
import { CopoAdorno } from "@/components/navidad/Navidad";
import { Casita } from "@/components/gimmick/Casita";

const ICONOS = { ok: "✅", buscar: "🔍", grafica: "📊", leads: "📥", venta: "💰" } as const;
const CASITAS = { ok: "contenta", buscar: "busca" } as const; // «ok» = sin pendientes (lo celebra) · «buscar» = no aparece nada

/** Mensaje cuando no hay nada que mostrar: qué pasa, por qué y (si se puede) qué hacer. */
export function EstadoVacio({
  icono = "ok",
  titulo,
  texto,
  compact = false,
  children,
}: {
  icono?: keyof typeof ICONOS;
  titulo: string;
  texto?: string;
  compact?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={clsx("flex flex-col items-center text-center", compact ? "gap-1 py-4" : "gap-1.5 py-10")}>
      {icono === "ok" || icono === "buscar" ? (
        <Casita pose={CASITAS[icono]} className={compact ? "h-20" : "h-36"} />
      ) : (
        <span className="relative">
          <span aria-hidden className={clsx("grid place-items-center rounded-full bg-slate-100", compact ? "h-9 w-9 text-lg" : "h-12 w-12 text-2xl")}>
            {ICONOS[icono]}
          </span>
          <CopoAdorno className="absolute -right-2 -top-1 text-xs" />
        </span>
      )}
      <p className="text-sm font-semibold text-slate-700">{titulo}</p>
      {texto && <p className="max-w-xs text-xs text-slate-500">{texto}</p>}
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}
