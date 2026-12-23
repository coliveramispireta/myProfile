"use client";

import type { ReactNode, ToggleEvent } from "react";

type Props = { group: string; id?: string; className?: string; children: ReactNode };

/** `details` nativo: los que comparten `group` se cierran entre sí. */
export default function AccordionItem({ group, id, className, children }: Props) {
  function onToggle(e: ToggleEvent<HTMLDetailsElement>) {
    const item = e.currentTarget;
    if (!item.open) return;
    // Navegadores sin soporte de `details name`.
    document.querySelectorAll<HTMLDetailsElement>(`details[name="${group}"][open]`).forEach((d) => {
      if (d !== item) d.open = false;
    });
    // Si se cerró uno largo de arriba, el título abierto puede quedar bajo el encabezado o fuera de la pantalla.
    const header = document.querySelector("header")?.offsetHeight ?? 0;
    if (item.getBoundingClientRect().top < header) item.scrollIntoView({ block: "start" });
  }

  return (
    <details name={group} id={id} className={className} onToggle={onToggle}>
      {children}
    </details>
  );
}
