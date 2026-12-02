"use client";

import { useSyncExternalStore } from "react";
import clsx from "clsx";
import { anioQueSeFesteja, temporadaDe, type Temporada } from "@/lib/temporada";

/**
 * Adornos de temporada (Navidad y Año Nuevo; fechas en src/lib/temporada.ts). Son SOLO decoración: no cambian ningún
 * dato ni función, no reciben clics (pointer-events: none), los lectores de pantalla los ignoran y las animaciones se
 * apagan si el equipo pide "reducir movimiento". Fuera de temporada no se dibuja nada.
 */
const sinCambios = () => () => {};

/** Solo en el servidor local de pruebas: ?temporada=navidad | anionuevo | ninguna para ver una temporada antes de que llegue. */
function temporadaDePrueba(): Temporada | null | undefined {
  if (process.env.NODE_ENV === "production") return undefined;
  try {
    const pedida = new URLSearchParams(window.location.search).get("temporada");
    if (pedida) sessionStorage.setItem("vh-temporada-prueba", pedida);
    const v = sessionStorage.getItem("vh-temporada-prueba");
    if (v === "navidad" || v === "anionuevo") return v;
    if (v === "ninguna") return null;
  } catch {
    /* ignorar */
  }
  return undefined;
}

function temporadaActual(): Temporada | null {
  const prueba = temporadaDePrueba();
  return prueba === undefined ? temporadaDe() : prueba;
}

export function useTemporada(): Temporada | null {
  // En el servidor siempre "ninguna": se decide en el navegador, con la fecha del día en que se abre la página.
  return useSyncExternalStore(sinCambios, temporadaActual, () => null);
}

function useAnio(): number {
  return useSyncExternalStore(sinCambios, () => anioQueSeFesteja(), () => 0);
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

function GorroFiesta({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 56" className={className}>
      <path d="M24 8 L43 50 Q24 56 5 50 Z" fill="#231f20" stroke="#d4a017" strokeWidth="2" />
      <path d="M17.5 22 L31 24 L33.5 30 L15 27.5 Z M11 36 L37 39 L40 45 L8.5 41.5 Z" fill="#f2c14e" />
      <circle cx="24" cy="8" r="6.5" fill="#d60f27" />
    </svg>
  );
}

/** Envuelve el logo y le pone el gorro de la temporada sobre el ícono. Sin temporada, el logo queda igual. */
export function ConGorro({ children, className }: { children: React.ReactNode; className?: string }) {
  const temporada = useTemporada();
  return (
    <div className={clsx("relative", className)}>
      {children}
      {temporada === "navidad" && <Gorro className="pointer-events-none absolute -left-[3%] -top-[32%] w-[13%] -rotate-[24deg]" />}
      {temporada === "anionuevo" && <GorroFiesta className="pointer-events-none absolute -left-[2%] -top-[42%] w-[10%] -rotate-[26deg]" />}
    </div>
  );
}

/** Dónde va el gorro de la temporada sobre el techo de la casita, según la pose (en % de la imagen). */
const GORRO_EN_CASITA = {
  saludo: { navidad: { left: "40%", top: "-16%", width: "36%" }, anionuevo: { left: "46%", top: "-16%", width: "22%" } },
  celebra: { navidad: { left: "39%", top: "-14%", width: "32%" }, anionuevo: { left: "45%", top: "-14%", width: "20%" } },
  contenta: { navidad: { left: "34%", top: "-18%", width: "50%" }, anionuevo: { left: "43%", top: "-17%", width: "30%" } },
} as const;

export function SombreroCasita({ pose }: { pose: keyof typeof GORRO_EN_CASITA }) {
  const temporada = useTemporada();
  if (!temporada) return null;
  return (
    <span className="pointer-events-none absolute block -rotate-[8deg]" style={GORRO_EN_CASITA[pose][temporada]}>
      {temporada === "navidad" ? <Gorro className="block h-auto w-full" /> : <GorroFiesta className="block h-auto w-full" />}
    </span>
  );
}

const COLORES = ["#e11d2e", "#f6b417", "#1f9d55", "#2f80ed"];
const COLORES_FIESTA = ["#f2c14e", "#d4a017", "#d60f27", "#9aa7bd"]; // dorados, rojo de la marca y plata

/** Navidad: serie de luces de colores. Año Nuevo: serie dorada y plateada de banderines. */
export function LucesNavidad({ className }: { className?: string }) {
  const temporada = useTemporada();
  if (!temporada) return null;
  return (
    <div aria-hidden className={clsx("luces-navidad pointer-events-none flex h-4 overflow-hidden", className)}>
      {Array.from({ length: 80 }, (_, i) =>
        temporada === "navidad" ? (
          <svg key={i} viewBox="0 0 28 16" width="28" height="16" className="shrink-0">
            <path d="M0 1 Q14 8 28 1" fill="none" stroke="#3f6b52" strokeWidth="1.2" />
            <rect x="12.2" y="4" width="3.6" height="3" rx="0.6" fill="#3f6b52" />
            <ellipse className="foco" cx="14" cy="11" rx="3.1" ry="4.4" fill={COLORES[i % COLORES.length]} style={{ animationDelay: `${(i % 4) * 0.45}s` }} />
          </svg>
        ) : (
          <svg key={i} viewBox="0 0 22 16" width="22" height="16" className="shrink-0">
            <path d="M0 1 Q11 5 22 1" fill="none" stroke="#b8942f" strokeWidth="1.2" />
            <path className="foco" d="M4 3 L18 3 L11 15 Z" fill={COLORES_FIESTA[i % COLORES_FIESTA.length]} style={{ animationDelay: `${(i % 4) * 0.45}s` }} />
          </svg>
        )
      )}
    </div>
  );
}

/** Estallidos de fuegos artificiales (solo en el inicio de sesión, en Año Nuevo). */
function Fuegos() {
  const estallidos = [
    { x: "14%", y: "22%", color: "#f2c14e", demora: 0 },
    { x: "84%", y: "18%", color: "#d60f27", demora: 1.1 },
    { x: "78%", y: "74%", color: "#f2c14e", demora: 2.2 },
    { x: "20%", y: "78%", color: "#5b8def", demora: 3.1 },
  ];
  return (
    <>
      {estallidos.map((e) => (
        <span key={`${e.x}-${e.y}`} className="fuego" style={{ left: e.x, top: e.y }}>
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--angulo": `${(360 / 14) * i}deg`, background: e.color, animationDelay: `${e.demora}s` } as React.CSSProperties} />
          ))}
        </span>
      ))}
    </>
  );
}

/**
 * Lo que cae: nieve en Navidad, confeti en Año Nuevo. En el inicio de sesión cae detrás de la tarjeta (y en Año Nuevo hay
 * fuegos artificiales); dentro del CRM (`suave`) cae por encima de la pantalla con menos piezas, más pequeñas y tenues.
 */
export function Nieve({ suave = false }: { suave?: boolean }) {
  const temporada = useTemporada();
  if (!temporada) return null;
  const confeti = temporada === "anionuevo";
  return (
    // Dentro del CRM: sobre el contenido, pero debajo de las luces, menús, paneles y ventanas (z-10 en adelante).
    <div aria-hidden className={clsx("nieve pointer-events-none fixed inset-0 overflow-hidden", suave && "z-[5]")}>
      {confeti && !suave && <Fuegos />}
      {Array.from({ length: suave ? 24 : 36 }, (_, i) => {
        // Posiciones y ritmos fijos (derivados del índice) para que se vea repartida sin usar azar.
        const tam = suave ? 3 + ((i * 7) % 4) : 4 + ((i * 7) % 5);
        const dur = (suave ? 13 : 9) + ((i * 11) % 9);
        const opacidad = suave ? 0.3 + ((i * 3) % 4) / 10 : 0.45 + ((i * 3) % 5) / 10;
        return (
          <span
            key={i}
            className={confeti ? "confeti" : "copo"}
            style={{
              left: `${(i * 37) % 100}%`,
              width: tam,
              height: confeti ? tam * 1.9 : tam,
              ...(confeti ? { background: COLORES_FIESTA[i % COLORES_FIESTA.length] } : null),
              animationDuration: `${dur}s`,
              animationDelay: `-${(i * 5) % dur}s`,
              opacity: opacidad,
            }}
          />
        );
      })}
    </div>
  );
}

/** Saludo de temporada. */
export function FelicesFiestas({ className }: { className?: string }) {
  const temporada = useTemporada();
  const anio = useAnio();
  if (!temporada) return null;
  return (
    <p className={clsx("text-xs font-semibold text-brand", className)}>
      <span aria-hidden>{temporada === "navidad" ? "🎄 " : "🎉 "}</span>
      {temporada === "navidad" ? "¡Felices fiestas!" : `¡Feliz Año Nuevo ${anio}!`}
      <span aria-hidden>{temporada === "navidad" ? " ✨" : " 🥂"}</span>
    </p>
  );
}

/** Pequeño adorno para acompañar íconos, por ejemplo en las pantallas vacías. */
export function CopoAdorno({ className }: { className?: string }) {
  const temporada = useTemporada();
  if (!temporada) return null;
  return (
    <span aria-hidden className={clsx("pointer-events-none select-none", className)}>
      {temporada === "navidad" ? "❄️" : "🎉"}
    </span>
  );
}
