"use client";

import { usePathname } from "next/navigation";
import { counterpart, htmlLang, t, type Lang } from "../i18n";

/** Opens this page in the other language, at the section being read. */
export default function LanguageLink({ lang, className }: { lang: Lang; className?: string }) {
  const other: Lang = lang === "zh" ? "en" : "zh";
  const href = counterpart(lang, usePathname());

  return (
    // A plain link: each language has its own <html lang>, so this is a full page load anyway.
    <a
      href={href}
      hrefLang={htmlLang[other]}
      lang={htmlLang[other]}
      className={className}
      onClick={(e) => {
        const line = window.innerHeight * 0.4;
        const reading = [...document.querySelectorAll("main > section[id]")]
          .filter((s) => s.getBoundingClientRect().top <= line)
          .pop();
        if (reading && reading.id !== "top") e.currentTarget.href = `${href}#${reading.id}`;
      }}
    >
      {t(lang).nav.switchTo}
    </a>
  );
}
