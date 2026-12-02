"use client";

import clsx from "clsx";
import { useTemporada } from "@/components/navidad/Navidad";
import { CasitaDibujo, type PoseCasita } from "./CasitaDibujo";

export type { PoseCasita };

/** La casita de Vitro Hogar. Es decorativa: no recibe clics y los lectores de pantalla la ignoran. */
export function Casita({ pose, animacion, className }: { pose: PoseCasita; animacion?: "brincar" | "entrar"; className?: string }) {
  const temporada = useTemporada();
  return (
    // La altura la da `className` (p. ej. h-24); el ancho sale de la proporción del dibujo.
    <div aria-hidden className={clsx("pointer-events-none select-none", animacion === "entrar" && "casita-entrar", className)}>
      <div className={clsx("h-full", animacion === "brincar" && "casita-brincar")} style={{ aspectRatio: "356 / 422" }}>
        <CasitaDibujo pose={pose} temporada={temporada} />
      </div>
    </div>
  );
}
