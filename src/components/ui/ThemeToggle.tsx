"use client";

import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Sin almacenamiento, el cambio dura solo esta visita.
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="grid size-11 place-items-center rounded-lg hover:bg-line/60">
      <MoonIcon className="size-5 dark:hidden" />
      <SunIcon className="hidden size-5 dark:block" />
    </button>
  );
}
