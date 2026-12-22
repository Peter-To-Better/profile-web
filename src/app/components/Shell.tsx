import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_TC, Space_Grotesk } from "next/font/google";
import { htmlLang, localePath, t, type Lang } from "../i18n";
import Companion from "./Companion";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Split into many small files by character; the browser fetches only what the page uses.
const notoTC = Noto_Sans_TC({ variable: "--font-noto-tc", weight: ["400", "500", "700"], preload: false });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Title, description and links to the other language, for one page in one language. */
export function pageMetadata(lang: Lang, path: "/" | "/projects"): Metadata {
  const { meta } = t(lang);
  const title = path === "/" ? meta.title : meta.projectsTitle;
  const description = path === "/" ? meta.description : meta.projectsDescription;
  const url = localePath(lang, path);
  return {
    metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "zh-TW": localePath("zh", path), en: localePath("en", path), "x-default": localePath("zh", path) },
    },
  };
}

export const viewport: Viewport = { themeColor: "#14243A" };

/** The document shared by both root layouts; only the language differs. */
export default function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[lang]} data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${inter.variable} ${notoTC.variable}`}>
      <body className="antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2 focus:text-navy"
        >
          {t(lang).skip}
        </a>
        {children}
        <Companion />
      </body>
    </html>
  );
}
