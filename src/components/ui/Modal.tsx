"use client";

import { useEffect, useId, useRef } from "react";
import clsx from "clsx";

/** Cuadro de diálogo simple. Enfoca el primer campo SOLO al abrir (no en cada tecla). */
export function Modal({
  open,
  onClose,
  title,
  children,
  icon,
  adorno,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  /** Dibujo que se asoma por detrás del cuadro, arriba (no recibe clics). Se omite en pantallas muy bajitas. */
  adorno?: React.ReactNode;
}) {
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    ref.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div className="pointer-events-none relative flex w-full max-w-md flex-col">
        {adorno && <div className="[@media(max-height:440px)]:hidden">{adorno}</div>}
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={clsx(
            "pointer-events-auto relative z-10 w-full overflow-y-auto rounded-2xl bg-white p-6 shadow-xl",
            adorno ? "max-h-[calc(92vh-7rem)] [@media(max-height:440px)]:max-h-[92vh]" : "max-h-[92vh]",
          )}
        >
          {icon && <div className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-red-50 text-xl text-brand">{icon}</div>}
          <h2 id={titleId} className="mb-2 text-lg font-semibold text-slate-900">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </div>
  );
}
