"use client";

import { useSyncExternalStore } from "react";
import clsx from "clsx";
import { esNavidad } from "@/lib/temporada";

/**
 * Adornos navideños. Son SOLO decoración: no cambian ningún dato ni función, no reciben clics (pointer-events: none),
 * los lectores de pantalla los ignoran y las animaciones se apagan si el equipo pide "reducir movimiento".
 * Fuera de temporada (ver src/lib/temporada.ts) no se dibuja nada.
 */
const sinCambios = () => () => {};
export function useNavidad(): boolean {
  // En el servidor siempre "no": se decide en el navegador, con la fecha del día en que se abre la página.
  return useSyncExternalStore(sinCambios, () => esNavidad(), () => false);
}

function Gorro({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 52" className={className}>
      <path d="M10 40 C14 18 28 4 44 6 C52 7 57 13 58 22 L50 20 C49 26 50 33 52 40 Z" fill="#d60f27" />
      <path d="M30 12 C38 9 46 10 52 15 C46 14 38 17 34 24 Z" fill="#b00c20" />
      <circle cx="56" cy="24" r="6.5" fill="#fff" stroke="#cbd5e1" strokeWidth="1" />
      <rect x="5" y="37" width="52" height="12" rx="6" fill="#fff" stroke="#cbd5e1" strokeWidth="1" />
    </svg>
  );
}

/** Envuelve el logo y le pone un gorro navideño sobre el ícono. Sin temporada, el logo queda igual. */
export function ConGorro({ children, className }: { children: React.ReactNode; className?: string }) {
  const navidad = useNavidad();
  return (
    <div className={clsx("relative", className)}>
      {children}
      {navidad && <Gorro className="pointer-events-none absolute -left-[3%] -top-[32%] w-[13%] -rotate-[24deg]" />}
    </div>
  );
}

const COLORES = ["#e11d2e", "#f6b417", "#1f9d55", "#2f80ed"];

/** Serie de luces: un cable con focos de colores que parpadean suavemente. */
export function LucesNavidad({ className }: { className?: string }) {
  const navidad = useNavidad();
  if (!navidad) return null;
  return (
    <div aria-hidden className={clsx("luces-navidad pointer-events-none flex h-4 overflow-hidden", className)}>
      {Array.from({ length: 80 }, (_, i) => (
        <svg key={i} viewBox="0 0 28 16" width="28" height="16" className="shrink-0">
          <path d="M0 1 Q14 8 28 1" fill="none" stroke="#3f6b52" strokeWidth="1.2" />
          <rect x="12.2" y="4" width="3.6" height="3" rx="0.6" fill="#3f6b52" />
          <ellipse className="foco" cx="14" cy="11" rx="3.1" ry="4.4" fill={COLORES[i % COLORES.length]} style={{ animationDelay: `${(i % 4) * 0.45}s` }} />
        </svg>
      ))}
    </div>
  );
}

/**
 * Nieve suave. En el inicio de sesión cae detrás de la tarjeta; dentro del CRM (`suave`) cae por encima de la pantalla
 * con menos copos, más pequeños y tenues para no estorbar la lectura. Nunca recibe clics.
 */
export function Nieve({ suave = false }: { suave?: boolean }) {
  const navidad = useNavidad();
  if (!navidad) return null;
  return (
    // Dentro del CRM: sobre el contenido, pero debajo de las luces, menús, paneles y ventanas (z-10 en adelante).
    <div aria-hidden className={clsx("nieve pointer-events-none fixed inset-0 overflow-hidden", suave && "z-[5]")}>
      {Array.from({ length: suave ? 24 : 36 }, (_, i) => {
        // Posiciones y ritmos fijos (derivados del índice) para que se vea repartida sin usar azar.
        const tam = suave ? 3 + ((i * 7) % 4) : 4 + ((i * 7) % 5);
        const dur = (suave ? 13 : 9) + ((i * 11) % 9);
        const opacidad = suave ? 0.3 + ((i * 3) % 4) / 10 : 0.45 + ((i * 3) % 5) / 10;
        return (
          <span
            key={i}
            className="copo"
            style={{ left: `${(i * 37) % 100}%`, width: tam, height: tam, animationDuration: `${dur}s`, animationDelay: `-${(i * 5) % dur}s`, opacity: opacidad }}
          />
        );
      })}
    </div>
  );
}

/** Saludo de temporada. */
export function FelicesFiestas({ className }: { className?: string }) {
  const navidad = useNavidad();
  if (!navidad) return null;
  return (
    <p className={clsx("text-xs font-semibold text-brand", className)}>
      <span aria-hidden>🎄 </span>¡Felices fiestas!<span aria-hidden> ✨</span>
    </p>
  );
}

/** Pequeño adorno (copo) para acompañar íconos, por ejemplo en las pantallas vacías. */
export function CopoAdorno({ className }: { className?: string }) {
  const navidad = useNavidad();
  if (!navidad) return null;
  return (
    <span aria-hidden className={clsx("pointer-events-none select-none", className)}>
      ❄️
    </span>
  );
}
