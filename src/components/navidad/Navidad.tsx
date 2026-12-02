"use client";

import { useSyncExternalStore } from "react";
import clsx from "clsx";
import { TEMPORADAS, anioQueSeFesteja, temporadaDe, type Temporada } from "@/lib/temporada";

/**
 * Adornos de temporada (Navidad, Año Nuevo, 14 de febrero, mes patrio y Día de Muertos; fechas en src/lib/temporada.ts). Son SOLO decoración: no cambian ningún
 * dato ni función, no reciben clics (pointer-events: none), los lectores de pantalla los ignoran y las animaciones se
 * apagan si el equipo pide "reducir movimiento". Fuera de temporada no se dibuja nada.
 */
const sinCambios = () => () => {};

/** Solo en el servidor local de pruebas: ?temporada=navidad | anionuevo | amor | patrias | muertos | ninguna, para verla antes. */
function temporadaDePrueba(): Temporada | null | undefined {
  if (process.env.NODE_ENV === "production") return undefined;
  try {
    const pedida = new URLSearchParams(window.location.search).get("temporada");
    if (pedida) sessionStorage.setItem("vh-temporada-prueba", pedida);
    const v = sessionStorage.getItem("vh-temporada-prueba");
    if (TEMPORADAS.includes(v as Temporada)) return v as Temporada;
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

const CORAZON = "M12 21C3 15 1 10 3 6.5C5 3 10 3 12 7C14 3 19 3 21 6.5C23 10 21 15 12 21Z";

function Corazones({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 34" className={className}>
      <g transform="translate(0 8)">
        <path d={CORAZON} fill="#e11d2e" stroke="#fff" strokeWidth="1.4" />
      </g>
      <g transform="translate(19 0) scale(0.75)">
        <path d={CORAZON} fill="#f0609e" stroke="#fff" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

function SombreroCharro({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 44" className={className}>
      <path d="M2 28 C8 22 14 28 20 30 H44 C50 28 56 22 62 28 C61 38 48 42 32 42 C16 42 3 38 2 28 Z" fill="#e9bd62" stroke="#6b4a22" strokeWidth="2" />
      <path d="M18 32 C18 18 20 5 26 3 C30 2 30 7 32 7 C34 7 34 2 38 3 C44 5 46 18 46 32 C38 37 26 37 18 32 Z" fill="#f2cd7c" stroke="#6b4a22" strokeWidth="2" />
      <path d="M19 27 C22 29 25 30 27.5 30.4" fill="none" stroke="#0a8a4d" strokeWidth="5" />
      <path d="M27.5 30.4 C30 30.8 34 30.8 36.5 30.4" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M36.5 30.4 C39 30 42 29 45 27" fill="none" stroke="#d3241f" strokeWidth="5" />
    </svg>
  );
}

/** Flor de cempasúchil. */
function Cempasuchil({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="-20 -20 40 40" className={className}>
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} r="6.5" cx="0" cy="-12" fill="#f7901e" stroke="#7a3d05" strokeWidth="1" transform={`rotate(${i * 40})`} />
      ))}
      <circle r="12" fill="#f7901e" />
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} r="4.6" cx="0" cy="-6.5" fill="#fbb52c" transform={`rotate(${i * 51.4 + 20})`} />
      ))}
      <circle r="5" fill="#d96a0b" />
    </svg>
  );
}

/** Envuelve el logo y le pone el adorno de la temporada sobre el ícono. Sin temporada, el logo queda igual. */
export function ConGorro({ children, className }: { children: React.ReactNode; className?: string }) {
  const temporada = useTemporada();
  return (
    <div className={clsx("relative", className)}>
      {children}
      {temporada === "navidad" && <Gorro className="pointer-events-none absolute -left-[3%] -top-[32%] w-[13%] -rotate-[24deg]" />}
      {temporada === "anionuevo" && <GorroFiesta className="pointer-events-none absolute -left-[2%] -top-[42%] w-[10%] -rotate-[26deg]" />}
      {temporada === "amor" && <Corazones className="pointer-events-none absolute -left-[3%] -top-[30%] w-[12%] -rotate-[14deg]" />}
      {temporada === "patrias" && <SombreroCharro className="pointer-events-none absolute -left-[4%] -top-[30%] w-[15%] -rotate-[18deg]" />}
      {temporada === "muertos" && <Cempasuchil className="pointer-events-none absolute -left-[3%] -top-[24%] w-[9%]" />}
    </div>
  );
}

const COLORES = ["#e11d2e", "#f6b417", "#1f9d55", "#2f80ed"];
const COLORES_FIESTA = ["#f2c14e", "#d4a017", "#d60f27", "#9aa7bd"]; // dorados, rojo de la marca y plata
const COLORES_AMOR = ["#e11d2e", "#f0609e", "#f8a5c2"];
const COLORES_PATRIOS = ["#0a8a4d", "#f5f5f4", "#d3241f"];
const COLORES_MUERTOS = ["#e0218a", "#f7901e", "#7b3fa0", "#16a3b8", "#fbc02d"];
/** Colores de lo que cae (y de los fuegos artificiales) en cada temporada. */
const CAEN: Record<Temporada, string[]> = {
  navidad: COLORES,
  anionuevo: COLORES_FIESTA,
  amor: COLORES_AMOR,
  patrias: COLORES_PATRIOS,
  muertos: ["#f7901e", "#fbb52c", "#f97316"], // pétalos de cempasúchil
};

/** Un tramo de la guirnalda: foco, banderín, corazón o papel picado, según la temporada. */
function Tramo({ temporada, i }: { temporada: Temporada; i: number }) {
  const demora = { animationDelay: `${(i % 4) * 0.45}s` };
  if (temporada === "navidad")
    return (
      <svg viewBox="0 0 28 16" width="28" height="16" className="shrink-0">
        <path d="M0 1 Q14 8 28 1" fill="none" stroke="#3f6b52" strokeWidth="1.2" />
        <rect x="12.2" y="4" width="3.6" height="3" rx="0.6" fill="#3f6b52" />
        <ellipse className="foco" cx="14" cy="11" rx="3.1" ry="4.4" fill={COLORES[i % COLORES.length]} style={demora} />
      </svg>
    );
  if (temporada === "anionuevo")
    return (
      <svg viewBox="0 0 22 16" width="22" height="16" className="shrink-0">
        <path d="M0 1 Q11 5 22 1" fill="none" stroke="#b8942f" strokeWidth="1.2" />
        <path className="foco" d="M4 3 L18 3 L11 15 Z" fill={COLORES_FIESTA[i % COLORES_FIESTA.length]} style={demora} />
      </svg>
    );
  if (temporada === "amor")
    return (
      <svg viewBox="0 0 24 16" width="24" height="16" className="shrink-0">
        <path d="M0 1 Q12 6 24 1" fill="none" stroke="#c2476f" strokeWidth="1.2" />
        <path className="foco" d={CORAZON} transform="translate(6 2.5) scale(0.5)" fill={COLORES_AMOR[i % COLORES_AMOR.length]} style={demora} />
      </svg>
    );
  const papel = temporada === "patrias" ? COLORES_PATRIOS : COLORES_MUERTOS;
  return (
    <svg viewBox="0 0 26 16" width="26" height="16" className="shrink-0">
      <path d="M0 1 H26" fill="none" stroke="#a8a29e" strokeWidth="1" />
      {/* papel picado: bandera con orilla ondulada y figuras caladas */}
      <path
        fillRule="evenodd"
        fill={papel[i % papel.length]}
        d="M2 1.5 H24 V13 Q22 16 20 13 Q18 16 16 13 Q14.5 16 13 13 Q11.5 16 10 13 Q8 16 6 13 Q4 16 2 13 Z M13 3.5 L15.5 7 L13 10.5 L10.5 7 Z M6 5 a1.6 1.6 0 1 0 0.01 0 Z M20 5 a1.6 1.6 0 1 0 0.01 0 Z"
      />
    </svg>
  );
}

/** La guirnalda de la temporada (luces, banderines, corazones o papel picado). */
export function LucesNavidad({ className }: { className?: string }) {
  const temporada = useTemporada();
  if (!temporada) return null;
  return (
    <div aria-hidden className={clsx("luces-navidad pointer-events-none flex h-4 overflow-hidden", className)}>
      {Array.from({ length: 80 }, (_, i) => (
        <Tramo key={i} temporada={temporada} i={i} />
      ))}
    </div>
  );
}

/** Estallidos de fuegos artificiales (solo en el inicio de sesión: Año Nuevo y mes patrio). */
function Fuegos({ colores }: { colores: string[] }) {
  const estallidos = [
    { x: "14%", y: "22%", color: colores[0], demora: 0 },
    { x: "84%", y: "18%", color: colores[2], demora: 1.1 },
    { x: "78%", y: "74%", color: colores[0], demora: 2.2 },
    { x: "20%", y: "78%", color: colores[3] ?? colores[1], demora: 3.1 },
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
 * Lo que cae: nieve (Navidad), confeti (Año Nuevo y mes patrio), corazones (febrero) o pétalos de cempasúchil (Día de
 * Muertos). En el inicio de sesión cae detrás de la tarjeta; dentro del CRM (`suave`) cae por encima de la pantalla con
 * menos piezas, más pequeñas y tenues.
 */
export function Nieve({ suave = false }: { suave?: boolean }) {
  const temporada = useTemporada();
  if (!temporada) return null;
  const pieza = temporada === "navidad" ? "copo" : temporada === "amor" ? "amorcito" : temporada === "muertos" ? "petalo" : "confeti";
  const colores = CAEN[temporada];
  return (
    // Dentro del CRM: sobre el contenido, pero debajo de las luces, menús, paneles y ventanas (z-10 en adelante).
    <div aria-hidden className={clsx("nieve pointer-events-none fixed inset-0 overflow-hidden", suave && "z-[5]")}>
      {!suave && temporada === "anionuevo" && <Fuegos colores={["#f2c14e", "#9aa7bd", "#d60f27", "#5b8def"]} />}
      {!suave && temporada === "patrias" && <Fuegos colores={["#0a8a4d", "#ffffff", "#d3241f", "#ffffff"]} />}
      {Array.from({ length: suave ? 24 : 36 }, (_, i) => {
        // Posiciones y ritmos fijos (derivados del índice) para que se vea repartida sin usar azar.
        const tam = (suave ? 3 + ((i * 7) % 4) : 4 + ((i * 7) % 5)) * (pieza === "amorcito" ? 2 : 1);
        const dur = (suave ? 13 : 9) + ((i * 11) % 9);
        const opacidad = suave ? 0.3 + ((i * 3) % 4) / 10 : 0.45 + ((i * 3) % 5) / 10;
        const color = colores[i % colores.length];
        return (
          <span
            key={i}
            className={pieza}
            style={{
              left: `${(i * 37) % 100}%`,
              width: tam,
              height: pieza === "confeti" ? tam * 1.9 : pieza === "petalo" ? tam * 1.5 : tam,
              ...(pieza === "confeti" || pieza === "petalo" ? { background: color } : null),
              ...(pieza === "amorcito" ? { color } : null),
              animationDuration: `${dur}s`,
              animationDelay: `-${(i * 5) % dur}s`,
              opacity: opacidad,
            }}
          >
            {pieza === "amorcito" && (
              <svg viewBox="0 0 24 24" width="100%" height="100%">
                <path d={CORAZON} fill="currentColor" />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}

const SALUDOS: Record<Temporada, { antes: string; despues: string; texto: (anio: number) => string }> = {
  navidad: { antes: "🎄", despues: "✨", texto: () => "¡Felices fiestas!" },
  anionuevo: { antes: "🎉", despues: "🥂", texto: (anio) => `¡Feliz Año Nuevo ${anio}!` },
  amor: { antes: "💘", despues: "💐", texto: () => "¡Feliz Día del Amor y la Amistad!" },
  patrias: { antes: "🎉", despues: "🎺", texto: () => "¡Viva México!" }, // sin emoji de bandera: Windows no lo dibuja
  muertos: { antes: "🌼", despues: "🕯️", texto: () => "¡Feliz Día de Muertos!" },
};

/** Saludo de temporada. */
export function FelicesFiestas({ className }: { className?: string }) {
  const temporada = useTemporada();
  const anio = useAnio();
  if (!temporada) return null;
  const saludo = SALUDOS[temporada];
  return (
    <p className={clsx("text-xs font-semibold text-brand", className)}>
      <span aria-hidden>{saludo.antes} </span>
      {saludo.texto(anio)}
      <span aria-hidden> {saludo.despues}</span>
    </p>
  );
}

const COPOS: Record<Temporada, string> = { navidad: "❄️", anionuevo: "🎉", amor: "💗", patrias: "🎊", muertos: "🌼" };

/** Pequeño adorno para acompañar íconos, por ejemplo en las pantallas vacías. */
export function CopoAdorno({ className }: { className?: string }) {
  const temporada = useTemporada();
  if (!temporada) return null;
  return (
    <span aria-hidden className={clsx("pointer-events-none select-none", className)}>
      {COPOS[temporada]}
    </span>
  );
}
