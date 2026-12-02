"use client";

import Image from "next/image";
import clsx from "clsx";
import { SombreroCasita } from "@/components/navidad/Navidad";

/** La casita de Vitro Hogar (recortes en public/gimmick). Es decorativa: no recibe clics y los lectores la ignoran. */
const POSES = {
  saludo: { src: "/gimmick/casita-saludo.webp", w: 403, h: 360 },
  celebra: { src: "/gimmick/casita-celebra.webp", w: 430, h: 360 },
  contenta: { src: "/gimmick/casita-contenta.webp", w: 275, h: 360 },
} as const;

export type PoseCasita = keyof typeof POSES;

export function Casita({ pose, animacion = "flotar", className }: { pose: PoseCasita; animacion?: "flotar" | "brincar" | "entrar"; className?: string }) {
  const p = POSES[pose];
  return (
    // La altura la da `className` (p. ej. h-24); el ancho sale de la proporción de la imagen.
    <div aria-hidden className={clsx("pointer-events-none select-none", animacion === "entrar" && "casita-entrar", className)}>
      <div className={clsx("relative h-full", animacion === "brincar" ? "casita-brincar" : "casita-flotar")} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
        <Image src={p.src} alt="" width={p.w} height={p.h} unoptimized className="h-full w-full" />
        <SombreroCasita pose={pose} />
      </div>
    </div>
  );
}
