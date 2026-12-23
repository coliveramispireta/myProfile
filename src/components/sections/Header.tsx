"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/types";
import { CloseIcon, MenuIcon } from "../ui/Icons";
import ThemeToggle from "../ui/ThemeToggle";

export default function Header({ nav }: { nav: Content["nav"] }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <a href="#contenido" className="btn btn-primary absolute top-2 left-4 z-30 -translate-y-24 focus:translate-y-0">
        {nav.skip}
      </a>
      <div className="wrap flex h-16 items-center gap-2">
        <a href="#inicio" aria-label={`Carlos Olivera Mispireta. ${nav.home}`} className="display mr-auto text-base leading-tight sm:text-lg">
          Carlos Olivera Mispireta
        </a>
        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex min-h-11 items-center rounded-lg px-3 text-[0.95rem] font-medium text-muted hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={nav.otherLang.href}
          hrefLang={nav.otherLang.hrefLang}
          lang={nav.otherLang.hrefLang}
          aria-label={`${nav.otherLang.label}: ${nav.otherLang.aria}`}
          className="grid size-11 place-items-center rounded-lg text-sm font-semibold hover:bg-line/60"
        >
          {nav.otherLang.label}
        </a>
        <ThemeToggle label={nav.theme} />
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? nav.close : nav.menu}
          className="-mr-2 grid size-11 place-items-center rounded-lg hover:bg-line/60 lg:hidden"
        >
          {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
      </div>
      <nav id="menu-movil" aria-label={nav.label} hidden={!open} className="border-t border-line lg:hidden">
        <ul className="wrap py-3">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-lg font-medium">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
