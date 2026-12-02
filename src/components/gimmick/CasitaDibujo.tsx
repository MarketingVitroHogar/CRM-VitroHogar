import { ARTE, type ParteCasita } from "./casitaArte";
import type { Temporada } from "@/lib/temporada";

/**
 * La casita dibujada en vectores (del archivo original de diseño), con cada pieza en su propio grupo para animarla
 * (ver "LA CASITA" en globals.css). Sin estado ni efectos: solo dibuja la pose y, en temporada, el gorro.
 */
export type PoseCasita = "saludo" | "celebra" | "contenta";

const TINTA = "#2d2c2b";

function Parte({ parte }: { parte: ParteCasita }) {
  return (
    <>
      {/* contorno grueso propio, para que la pieza conserve su orilla al moverse */}
      {parte.borde && <path d={parte.borde} fill={TINTA} stroke={TINTA} strokeWidth={11} strokeLinejoin="round" />}
      {parte.trazos.map(([d, color, opacidad], i) => (
        <path key={i} d={d} fill={color} fillOpacity={opacidad} />
      ))}
    </>
  );
}

/*
 * Gorros: se asientan en el pico del techo. Su orilla es un galón en "^" que sigue las dos aguas (de (276,163) al
 * pico (318,133) y baja hacia (354,164)), con sombra sobre las tejas y el mismo contorno oscuro del dibujo.
 */
const ORILLA = "M277 162 L318 133 L354 164";

function Orilla({ color, brillo }: { color: string; brillo: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={ORILLA} stroke="#000" strokeOpacity={0.22} strokeWidth={20} transform="translate(1 8)" />
      <path d={ORILLA} stroke={TINTA} strokeWidth={29} />
      <path d={ORILLA} stroke={color} strokeWidth={18} />
      <path d="M277 158 L318 129 L354 160" stroke={brillo} strokeWidth={5} />
    </g>
  );
}

function GorroNavidad() {
  return (
    <g>
      <path d="M278 158 C280 118 297 84 331 79 C356 76 376 94 383 119 L364 124 C360 112 354 108 348 110 C354 126 356 146 354 164 L318 133 Z" fill="#e3051f" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
      <path d="M331 85 C352 83 369 95 377 115 L366 118 C361 107 355 103 346 103 C343 95 338 89 331 85 Z M348 110 C354 126 356 146 354 164 L336 149 C344 138 346 124 342 108 Z" fill="#a50e12" />
      <path d="M290 135 C294 112 306 96 322 90" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={6} strokeLinecap="round" />
      <Orilla color="#ffffff" brillo="#e9e9e9" />
      <g className="cas-borla">
        <circle cx={375} cy={127} r={15} fill="#fff" stroke={TINTA} strokeWidth={6} />
        <path d="M368 135 C374 139 383 137 386 130" fill="none" stroke="#cfcfcf" strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
}

function GorroFiestaCasita() {
  return (
    <g>
      <path d="M280 159 L329 66 L353 163 L318 133 Z" fill="#ffd335" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
      <path d="M329 66 L353 163 L336 148 Z" fill="#f6a234" />
      <path d="M310 102 L337 99 L340 112 L303 116 Z M294 133 L316 126 L319 134 L289 154 Z" fill="#e3051f" />
      <Orilla color="#f6a234" brillo="#ffd335" />
      <g className="cas-borla">
        <circle cx={329} cy={64} r={11} fill="#e3051f" stroke={TINTA} strokeWidth={6} />
        <path d="M329 44 L329 36 M346 52 L353 46 M312 52 L305 46" stroke="#f6a234" strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Ojos cerrados de felicidad (para celebrar y para "todo atendido"). */
function OjosFelices() {
  return <path d="M224 272 C229 250 249 250 254 272 M263 272 C268 250 288 250 293 272" fill="none" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />;
}

/** Boca abierta de alegría, entre las comisuras de la sonrisa original. */
function BocaAbierta() {
  return (
    <g>
      <path d="M232 305 C246 313 262 314 280 305 C277 330 266 339 256 339 C243 339 234 326 232 305 Z" fill={TINTA} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      <path d="M243 329 C249 320 264 320 269 328 C262 336 250 337 243 329 Z" fill="#e3051f" />
    </g>
  );
}

export function CasitaDibujo({ pose, temporada }: { pose: PoseCasita; temporada: Temporada | null }) {
  const feliz = pose !== "saludo";
  const manoIzq = (
    <g className="cas-mano-izq">
      <Parte parte={ARTE.manoIzq} />
    </g>
  );
  // Los trazos 63-68 del original son los ojos; el torso llega justo antes, así que se pueden cambiar sin tocar el resto.
  const torso = ARTE.torso;
  return (
    <svg viewBox="104 28 356 422" className={`cas cas-${pose} h-full w-full overflow-visible`} aria-hidden focusable="false">
      <ellipse className="cas-sombra" cx={284} cy={438} rx={118} ry={9} fill="#000" fillOpacity={0.13} />
      <g className="cas-pie-izq">
        <Parte parte={ARTE.pieIzq} />
      </g>
      <g className="cas-torso">
        {/* al celebrar, la mano izquierda se levanta por delante del techo; en reposo va detrás del cuerpo */}
        {pose !== "celebra" && manoIzq}
        <Parte parte={torso} />
        {feliz ? (
          <OjosFelices />
        ) : (
          <>
            <g className="cas-ojo">
              <Parte parte={ARTE.ojoIzq} />
            </g>
            <g className="cas-ojo">
              <Parte parte={ARTE.ojoDer} />
            </g>
          </>
        )}
        {feliz && <BocaAbierta />}
        {temporada === "navidad" && <GorroNavidad />}
        {temporada === "anionuevo" && <GorroFiestaCasita />}
        {pose === "celebra" && manoIzq}
        <g className="cas-mano-der">
          <Parte parte={ARTE.manoDer} />
        </g>
      </g>
      <g className="cas-pie-der">
        <Parte parte={ARTE.pieDer} />
      </g>
    </svg>
  );
}
