import en from "./en";
import zh from "./zh";

export type Lang = "zh" | "en";
/** Chinese is the source of truth; TypeScript fails the build if English misses a key. */
export type Dictionary = typeof zh;

const dictionaries: Record<Lang, Dictionary> = { zh, en };

export const htmlLang: Record<Lang, string> = { zh: "zh-TW", en: "en" };
export const t = (lang: Lang) => dictionaries[lang];

/** Chinese lives at the root, English under /en. */
export function localePath(lang: Lang, path: string) {
  if (lang === "zh") return path;
  return path === "/" ? "/en" : path.startsWith("/#") ? `/en${path.slice(1)}` : `/en${path}`;
}

/** The same page in the other language. */
export function counterpart(lang: Lang, pathname: string) {
  return lang === "zh" ? localePath("en", pathname) : pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}
