"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import clsx from "clsx";
import { useTemporada } from "@/components/navidad/Navidad";
import type { Temporada } from "@/lib/temporada";

/**
 * La casita de Vitro Hogar. Cada pose es un SVG vectorial (public/gimmick) que trae su propia animación: camina y
 * saluda, festeja agitando los brazos o se ríe. Hay una versión por temporada, con su gorro. Es decorativa: no recibe
 * clics, los lectores la ignoran y se queda quieta si el equipo pide "reducir movimiento".
 */
const POSES = {
  saludo: { w: 460, h: 436 },
  celebra: { w: 460, h: 436 },
  contenta: { w: 326, h: 485 },
} as const;

export type PoseCasita = keyof typeof POSES;

export const rutaCasita = (pose: PoseCasita, temporada: Temporada | null) => `/gimmick/casita-${pose}${temporada ? `-${temporada}` : ""}.svg`;

const sinCambios = () => () => {};

export function Casita({ pose, animacion, className }: { pose: PoseCasita; animacion?: "brincar" | "entrar"; className?: string }) {
  const { w, h } = POSES[pose];
  const temporada = useTemporada();
  // La temporada solo se conoce en el navegador: se espera a saberla para no descargar primero la casita sin gorro.
  const enNavegador = useSyncExternalStore(sinCambios, () => true, () => false);
  return (
    // La altura la da `className` (p. ej. h-24); el ancho sale de la proporción del dibujo.
    <div aria-hidden className={clsx("pointer-events-none select-none", animacion === "entrar" && "casita-entrar", className)}>
      <div className={clsx("h-full", animacion === "brincar" && "casita-brincar")} style={{ aspectRatio: `${w} / ${h}` }}>
        {enNavegador && <Image src={rutaCasita(pose, temporada)} alt="" width={w} height={h} unoptimized loading="eager" className="h-full w-full" />}
      </div>
    </div>
  );
}
