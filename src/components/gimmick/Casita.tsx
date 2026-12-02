"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import clsx from "clsx";
import { useTemporada } from "@/components/navidad/Navidad";
import type { Temporada } from "@/lib/temporada";

/**
 * La casita de Vitro Hogar. Cada pose es un SVG vectorial (public/gimmick) que trae su propia animación: entra y
 * saluda, festeja agitando los brazos, se ríe, camina o busca con su lupa. Hay una versión por temporada, con su gorro. Es decorativa: no recibe
 * clics, los lectores la ignoran y se queda quieta si el equipo pide "reducir movimiento".
 */
const POSES = {
  saludo: { w: 448, h: 436 },
  celebra: { w: 460, h: 436 },
  contenta: { w: 326, h: 485 },
  camina: { w: 398, h: 446 },
  busca: { w: 384, h: 446 },
} as const;

export type PoseCasita = keyof typeof POSES;

export const rutaCasita = (pose: PoseCasita, temporada: Temporada | null) => `/gimmick/casita-${pose}${temporada ? `-${temporada}` : ""}.svg`;

const sinCambios = () => () => {};

type Props = { pose: PoseCasita; animacion?: "brincar" | "asomar"; alAparecer?: () => void; className?: string };

export function Casita({ pose, animacion, alAparecer, className }: Props) {
  const { w, h } = POSES[pose];
  const temporada = useTemporada();
  // La temporada solo se conoce en el navegador: se espera a saberla para no descargar primero la casita sin gorro.
  const enNavegador = useSyncExternalStore(sinCambios, () => true, () => false);
  // «asomar» arranca hasta que el dibujo ya cargó; si no, en una conexión lenta la salida pasaría sin verse.
  const [cargada, setCargada] = useState(false);
  return (
    // La altura la da `className` (p. ej. h-24); el ancho sale de la proporción del dibujo.
    <div aria-hidden className={clsx("pointer-events-none select-none", animacion === "asomar" && (cargada ? "casita-asoma" : "invisible"), className)}>
      <div className={clsx("h-full", animacion === "brincar" && "casita-brincar")} style={{ aspectRatio: `${w} / ${h}` }}>
        {enNavegador && (
          <Image
            src={rutaCasita(pose, temporada)}
            alt=""
            width={w}
            height={h}
            unoptimized
            loading="eager"
            onLoad={() => {
              setCargada(true);
              alAparecer?.();
            }}
            className="h-full w-full"
          />
        )}
      </div>
    </div>
  );
}
