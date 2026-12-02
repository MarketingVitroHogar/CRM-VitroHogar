"use client";

import Image from "next/image";
import clsx from "clsx";
import { useTemporada } from "@/components/navidad/Navidad";
import { GorroCasita, IMAGEN_CASITA, type PoseCasita } from "./GorroCasita";

/** La casita de Vitro Hogar (recortes en public/gimmick). Es decorativa: no recibe clics y los lectores la ignoran. */
const POSES = {
  saludo: "/gimmick/casita-saludo.webp",
  celebra: "/gimmick/casita-celebra.webp",
  contenta: "/gimmick/casita-contenta.webp",
} as const;

export type { PoseCasita };

export function Casita({ pose, animacion = "flotar", className }: { pose: PoseCasita; animacion?: "flotar" | "brincar" | "entrar"; className?: string }) {
  const p = IMAGEN_CASITA[pose];
  const temporada = useTemporada();
  return (
    // La altura la da `className` (p. ej. h-24); el ancho sale de la proporción de la imagen.
    <div aria-hidden className={clsx("pointer-events-none select-none", animacion === "entrar" && "casita-entrar", className)}>
      <div className={clsx("relative h-full", animacion === "brincar" ? "casita-brincar" : "casita-flotar")} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
        <Image src={POSES[pose]} alt="" width={p.w} height={p.h} unoptimized className="h-full w-full" />
        <GorroCasita pose={pose} temporada={temporada} />
      </div>
    </div>
  );
}
