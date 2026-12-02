"use client";

import { useState } from "react";
import clsx from "clsx";
import { Casita } from "./Casita";

/**
 * La casita sale de detrás de lo que va justo debajo (la tarjeta del inicio de sesión o el cuadro de Novedades) y saluda.
 * Quien la use debe pintar ese bloque encima (`relative z-10` y fondo sólido) para que la tape mientras sube.
 */
export function CasitaAsomada({ mensaje, className, casitaClassName, globoClassName }: { mensaje: React.ReactNode; className?: string; casitaClassName: string; globoClassName: string }) {
  const [aparecio, setAparecio] = useState(false); // el globo sale cuando la casita ya está en pantalla
  return (
    <div aria-hidden className={clsx("pointer-events-none relative z-0 flex justify-center", className)}>
      <Casita pose="saludo" animacion="asomar" alAparecer={() => setAparecio(true)} className={casitaClassName} />
      <span
        className={clsx(
          "absolute right-0 whitespace-nowrap rounded-2xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm",
          globoClassName,
          aparecio ? "casita-globo" : "invisible",
        )}
      >
        {mensaje}
      </span>
    </div>
  );
}
