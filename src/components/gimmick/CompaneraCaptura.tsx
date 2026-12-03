"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTemporada } from "@/components/navidad/Navidad";
import { LEAD_CARGADO_EVENT, momentoDeCaptura, type MomentoCaptura } from "@/lib/captura";
import { Casita, rutaCasita } from "./Casita";

const DURACION = 4000;
const DURACION_META = 5500;
const COLORES = ["#d60f27", "#f2c14e", "#1f9d55", "#2f80ed"];

/** En celular el formulario ocupa toda la pantalla: la casita sale justo arriba de sus botones, sin taparlos. */
function alturaSobreBotones(): number {
  if (window.innerWidth >= 640) return 0;
  const botones = document.querySelector("[data-acciones-lead]")?.getBoundingClientRect();
  return botones ? Math.max(0, Math.min(window.innerHeight - botones.top, window.innerHeight * 0.6)) : 0;
}

/**
 * Compañera de captura (solo Coordinación): al guardar ciertos leads del día, la casita sube desde la parte de abajo,
 * dice algo y se va sola. En computadora sale a la izquierda, fuera del panel «Nuevo lead»; los clics la atraviesan.
 */
export function CompaneraCaptura() {
  const [aviso, setAviso] = useState<(MomentoCaptura & { turno: number; base: number }) | null>(null);
  const turno = useRef(0);
  const temporada = useTemporada();

  const mostrar = useCallback((n: number) => {
    const momento = momentoDeCaptura(n);
    if (momento) setAviso({ ...momento, turno: ++turno.current, base: alturaSobreBotones() });
  }, []);

  // Las imágenes se descargan de antemano para que aparezca al instante.
  useEffect(() => {
    for (const pose of ["saludo", "contenta"] as const) new window.Image().src = rutaCasita(pose, temporada);
  }, [temporada]);

  useEffect(() => {
    function on(e: Event) {
      const id = (e as CustomEvent<{ leadId?: string }>).detail?.leadId;
      if (!id) return;
      fetch(`/api/leads/${id}/cargados-hoy`, { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (typeof data?.n === "number") mostrar(data.n);
        })
        .catch(() => {});
    }
    window.addEventListener(LEAD_CARGADO_EVENT, on);
    return () => window.removeEventListener(LEAD_CARGADO_EVENT, on);
  }, [mostrar]);

  // Solo en el servidor local de pruebas: /leads?captura=25 enseña ese momento sin capturar 25 leads.
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const n = Number(new URLSearchParams(window.location.search).get("captura"));
    if (!n) return;
    const t = setTimeout(() => mostrar(n), 800);
    return () => clearTimeout(t);
  }, [mostrar]);

  const duracion = aviso?.fiesta ? DURACION_META : DURACION;
  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), duracion);
    return () => clearTimeout(t);
  }, [aviso, duracion]);

  return (
    <div role="status" aria-live="polite" style={{ bottom: aviso?.base ?? 0 }} className="pointer-events-none fixed left-2 z-[60] overflow-hidden px-2 pt-10 sm:left-6 sm:overflow-visible">
      {aviso && (
        <div key={aviso.turno} className="captura flex items-end gap-2" style={{ animationDuration: `${duracion}ms` }}>
          <span className="relative">
            {aviso.fiesta && (
              <span aria-hidden className="celebracion-confeti">
                {Array.from({ length: 22 }, (_, i) => (
                  <i key={i} style={{ "--angulo": `${(360 / 22) * i}deg`, "--lejos": `${70 + ((i * 17) % 50)}px`, background: COLORES[i % COLORES.length] } as React.CSSProperties} />
                ))}
              </span>
            )}
            <Casita pose={aviso.pose} animacion={aviso.fiesta ? "brincar" : undefined} className="h-24 sm:h-40" />
          </span>
          <p className="mb-10 max-w-[11rem] rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-lg sm:mb-20 sm:max-w-[14rem]">
            {aviso.texto}
          </p>
        </div>
      )}
    </div>
  );
}
