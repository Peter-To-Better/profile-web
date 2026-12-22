"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { localePath, t, type Lang } from "../i18n";
import LanguageLink from "./LanguageLink";
import PMark from "./PMark";

const sections = ["work", "stack", "about", "contact"] as const;
const BLOG = "https://peter-to-better.com/";

export default function Navbar({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const text = t(lang).nav;

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-navy text-mist">
      <nav aria-label={text.label} className="wrap flex h-16 items-center justify-between">
        <Link href={localePath(lang, "/")} aria-label={text.home} className="flex items-center gap-3 text-ivory">
          <PMark className="h-8 w-auto" />
          <span className="font-display text-lg font-bold tracking-tight">Peter to better</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {sections.map((id) => (
            <Link key={id} href={localePath(lang, `/#${id}`)} className="transition-colors hover:text-ivory">
              {text[id]}
            </Link>
          ))}
          <a href={BLOG} className="transition-colors hover:text-ivory">
            {text.blog}
          </a>
          <LanguageLink lang={lang} className="border-l border-navy-line pl-8 text-ivory hover:underline hover:underline-offset-4" />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageLink lang={lang} className="p-2 text-ivory" />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? text.close : text.open}
            className="-mr-2.5 p-2.5"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" d={open ? "M6 18L18 6M6 6l12 12" : "M4 8h16M4 16h11"} />
            </svg>
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-navy-line md:hidden">
        <div className="wrap flex flex-col py-3 font-display text-xl">
          {sections.map((id) => (
            <Link key={id} href={localePath(lang, `/#${id}`)} onClick={() => setOpen(false)} className="py-3 text-ivory">
              {text[id]}
            </Link>
          ))}
          <a href={BLOG} className="py-3 text-ivory">
            {text.blog}
          </a>
        </div>
      </div>
    </header>
  );
}
