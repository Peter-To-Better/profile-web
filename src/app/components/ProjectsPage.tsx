import Image from "next/image";
import { getProjects } from "../data/projects";
import { t, type Lang } from "../i18n";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function ProjectsPage({ lang }: { lang: Lang }) {
  const text = t(lang).projects;
  const colon = lang === "zh" ? "：" : ": ";
  return (
    <>
      <Navbar lang={lang} />
      <main id="main">
        <header className="bg-navy text-mist">
          <div className="wrap pb-16 pt-32 sm:pb-20 sm:pt-40">
            <h1 className="text-5xl leading-none text-ivory sm:text-7xl">{text.heading}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">{text.intro}</p>
          </div>
        </header>

        <ul className="wrap py-8 sm:py-12">
          {getProjects(lang).map((p, i) => (
            <li key={p.title} className="grid gap-6 border-b border-line py-10 last:border-b-0 md:grid-cols-[1fr_1.4fr] md:gap-14 md:py-14">
              <div className="relative self-start overflow-hidden border border-line bg-sheet" style={{ aspectRatio: p.imageRatio ?? 1.6 }}>
                <Image src={p.image} alt={p.imageAlt} fill priority={i === 0} sizes="(max-width: 768px) 92vw, 34rem" className="object-cover object-top" />
              </div>
              <div>
                <h2 className="text-3xl leading-tight text-navy sm:text-4xl">{p.title}</h2>
                <p className="mt-2 font-display text-lg font-medium text-navy">{p.kind}</p>
                <p className="mt-5 max-w-2xl leading-relaxed">{p.description}</p>
                <p className="mt-4 text-muted">{text.builtWith(p.technologies)}</p>
                <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-semibold text-electric-dark">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="link">
                      {text.visit}<span className="sr-only">{colon}{p.title}</span>
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="link">
                      {text.code}<span className="sr-only">{colon}{p.title}</span>
                    </a>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </main>
      <Footer lang={lang} />
    </>
  );
}
