import type { Temporada } from "@/lib/temporada";

/**
 * Gorro de temporada que se ASIENTA en el techo de la casita: su orilla es un galón en "^" que sigue las dos aguas,
 * con sombra sobre el techo y el mismo contorno oscuro del dibujo. Se dibuja en las medidas (pixeles) de cada imagen,
 * por eso acompaña a la casita a cualquier tamaño.
 */
export const IMAGEN_CASITA = {
  // w/h: tamaño de la imagen; pico: centro de la franja roja en la punta del techo
  saludo: { w: 403, h: 360, pico: [207, 21] },
  celebra: { w: 430, h: 360, pico: [224, 35] },
  contenta: { w: 275, h: 360, pico: [136, 22] },
} as const;

export type PoseCasita = keyof typeof IMAGEN_CASITA;

const TINTA = "#1f1c1b";
const ORILLA = "M-37 35 L0 0 L38 35";

function Orilla({ color, brillo }: { color: string; brillo: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={ORILLA} stroke="#000" strokeOpacity={0.25} strokeWidth={18} transform="translate(1 8)" />
      <path d={ORILLA} stroke={TINTA} strokeWidth={25} />
      <path d={ORILLA} stroke={color} strokeWidth={16} />
      <path d="M-37 31 L0 -4 L38 31" stroke={brillo} strokeWidth={4} />
    </g>
  );
}

function Navidad() {
  return (
    <>
      <path d="M-37 33 C-38 -15 -21 -50 13 -55 C39 -58 59 -39 66 -14 L47 -9 C43 -21 37 -25 31 -23 C37 -7 40 13 38 33 L0 0 Z" fill="#ee1c15" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      <path d="M13 -50 C35 -51 52 -37 60 -17 L49 -15 C44 -26 37 -30 29 -30 C25 -39 20 -46 13 -50 Z M31 -23 C37 -7 40 13 38 33 L19 15 C28 4 29 -10 25 -26 Z" fill="#b5140f" />
      <path d="M-26 6 C-23 -18 -10 -36 6 -43" fill="none" stroke="#ff7a55" strokeWidth={5} strokeLinecap="round" />
      <Orilla color="#ffffff" brillo="#e4e4e4" />
      <circle cx={59} cy={-6} r={13} fill="#fff" stroke={TINTA} strokeWidth={5} />
      <path d="M53 1 C58 5 66 3 69 -3" fill="none" stroke="#cfcfcf" strokeWidth={3.5} strokeLinecap="round" />
    </>
  );
}

function AnioNuevo() {
  return (
    <>
      <path d="M-36 30 L10 -66 L35 32 L0 0 Z" fill="#ffc800" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      <path d="M10 -66 L35 32 L18 16 Z" fill="#e89b00" />
      <path d="M-8 -29 L18 -32 L21 -19 L-14 -15 Z M-23 2 L-1 -6 L2 3 L-28 22 Z" fill="#ee1c15" />
      <Orilla color="#e89b00" brillo="#ffd94d" />
      <circle cx={10} cy={-68} r={10} fill="#ee1c15" stroke={TINTA} strokeWidth={5} />
      <path d="M10 -86 L10 -94 M27 -79 L34 -85 M-7 -79 L-14 -85" stroke="#e89b00" strokeWidth={5} strokeLinecap="round" />
    </>
  );
}

export function GorroCasita({ pose, temporada }: { pose: PoseCasita; temporada: Temporada | null }) {
  if (!temporada) return null;
  const { w, h, pico } = IMAGEN_CASITA[pose];
  return (
    <svg aria-hidden focusable="false" viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full overflow-visible">
      <g transform={`translate(${pico[0]} ${pico[1]})`}>{temporada === "navidad" ? <Navidad /> : <AnioNuevo />}</g>
    </svg>
  );
}
