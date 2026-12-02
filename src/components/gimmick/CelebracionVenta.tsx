"use client";

import { useEffect, useState } from "react";
import { useTemporada } from "@/components/navidad/Navidad";
import { VENTA_EVENT, type VentaRegistrada } from "@/lib/celebracion";
import { Casita, rutaCasita } from "./Casita";

const DURACION = 5500;
const COLORES = ["#d60f27", "#f2c14e", "#1f9d55", "#2f80ed"];

/** Al registrar una venta, la casita salta unos segundos en una esquina. No tapa botones: los clics la atraviesan. */
export function CelebracionVenta() {
  const [venta, setVenta] = useState<{ nombre: string; n: number; frase: string | null } | null>(null);

  const temporada = useTemporada();

  // Se descargan de antemano para que aparezcan al instante: al registrar una venta y mientras algo carga.
  useEffect(() => {
    new window.Image().src = rutaCasita("celebra", temporada);
    new window.Image().src = rutaCasita("camina", temporada);
  }, [temporada]);

  useEffect(() => {
    let n = 0;
    function on(e: Event) {
      const { nombre = "", leadId } = (e as CustomEvent<VentaRegistrada>).detail ?? {};
      const turno = ++n;
      setVenta({ nombre, n: turno, frase: null });
      if (!leadId) return;
      // El número de venta del mes llega un instante después; si falla, la celebración sale igual sin él.
      fetch(`/api/leads/${leadId}/venta-del-mes`, { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (typeof data?.frase === "string") setVenta((v) => (v && v.n === turno ? { ...v, frase: data.frase } : v));
        })
        .catch(() => {});
    }
    window.addEventListener(VENTA_EVENT, on);
    return () => window.removeEventListener(VENTA_EVENT, on);
  }, []);

  useEffect(() => {
    if (!venta) return;
    const t = setTimeout(() => setVenta(null), DURACION);
    return () => clearTimeout(t);
  }, [venta]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex justify-center px-4 sm:inset-x-auto sm:right-6">
      {venta && (
        <div key={venta.n} className="celebracion relative flex flex-col items-center">
          <span aria-hidden className="celebracion-confeti">
            {Array.from({ length: 22 }, (_, i) => (
              <i key={i} style={{ "--angulo": `${(360 / 22) * i}deg`, "--lejos": `${90 + ((i * 17) % 60)}px`, background: COLORES[i % COLORES.length] } as React.CSSProperties} />
            ))}
          </span>
          <Casita pose="celebra" animacion="brincar" className="h-40 sm:h-52" />
          <div className="mt-2 max-w-[16rem] rounded-xl border border-slate-200 bg-white px-4 py-2 text-center shadow-lg">
            <p className="text-sm font-bold text-brand">
              <span aria-hidden>🎉 </span>¡Venta registrada!
            </p>
            {venta.nombre && <p className="truncate text-xs text-slate-600">{venta.nombre}</p>}
            {venta.frase && <p className="casita-globo-ya mt-1 text-sm font-semibold text-slate-800">⭐ {venta.frase}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
