"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getFeatured, type Project } from "../data/projects";
import { localePath, t, type Lang } from "../i18n";
import { gsap } from "../lib/gsap";
import Clauses from "./Clauses";

const tones = [
  { sheet: "bg-navy text-mist", title: "text-ivory", frame: "border-navy-line" },
  { sheet: "bg-sheet text-body", title: "text-navy", frame: "border-line" },
  { sheet: "bg-electric-dark text-white", title: "text-white", frame: "border-white/20" },
  { sheet: "bg-[#e6e1d6] text-body", title: "text-navy", frame: "border-line" },
];

function Sheet({ project, index, lang }: { project: Project; index: number; lang: Lang }) {
  const text = t(lang).work;
  const tone = tones[index % tones.length];
  const href = project.link ?? project.github;

  return (
    <li className="stack-item" style={{ "--i": index } as React.CSSProperties}>
      <article
        className={`sheet grid origin-top-left gap-8 p-6 sm:p-10 lg:min-h-[34rem] lg:grid-cols-[1fr_1.35fr] lg:gap-14 lg:p-14 ${tone.sheet}`}
      >
        <div className="flex flex-col">
          <h3 className={`text-4xl leading-none sm:text-5xl ${tone.title}`}>{project.title}</h3>
          <p className={`mt-4 font-display text-lg font-medium leading-snug sm:text-xl ${tone.title}`}>{project.kind}</p>
          <p className="mt-6 leading-relaxed">{project.description}</p>
          <p className={`mt-4 font-semibold ${tone.title}`}>{project.outcome}</p>
          <p className="mt-8 lg:mt-auto lg:pt-8">
            <a href={href} target="_blank" rel="noopener noreferrer" className={`link font-semibold ${tone.title}`}>
              {project.link ? text.visit(project.link.replace("https://", "")) : text.code}
            </a>
          </p>
        </div>
        <div className={`relative self-center overflow-hidden border ${tone.frame}`} style={{ aspectRatio: project.imageRatio ?? 1.6 }}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 92vw, 46rem"
            className="object-cover object-top"
          />
        </div>
      </article>
    </li>
  );
}

export default function Work({ lang }: { lang: Lang }) {
  const text = t(lang).work;
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    // Same condition as the sticky pile in globals.css
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem) and (min-height: 46rem)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".stack-item");
      // Each sheet settles back as the next one slides over it
      items.slice(0, -1).forEach((item, i) => {
        gsap.to(item.querySelector(".sheet"), {
          scale: 0.94,
          ease: "none",
          scrollTrigger: { trigger: items[i + 1], start: "top bottom", end: "top 120px", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="work" className="wrap relative py-20 sm:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
        <h2 className="max-w-3xl text-4xl leading-[1.05] text-navy sm:text-6xl"><Clauses parts={text.heading} /></h2>
        <Link href={localePath(lang, "/projects")} className="link font-semibold text-electric-dark">
          {text.all}
        </Link>
      </div>
      <ol className="space-y-6">
        {getFeatured(lang).map((p, i) => (
          <Sheet key={p.title} project={p} index={i} lang={lang} />
        ))}
      </ol>
    </section>
  );
}
