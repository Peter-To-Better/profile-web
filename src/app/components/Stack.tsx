"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getFeatured } from "../data/projects";
import { t, type Lang } from "../i18n";
import { ScrollTrigger } from "../lib/gsap";
import Clauses from "./Clauses";

const layers = [
  { items: ["Next.js", "React", "Electron", "Bootstrap", "Tailwind CSS"] },
  { items: ["NestJS", "GraphQL", "FastAPI", "Flask", "PHP"] },
  { items: ["LangGraph", "LangChain", "Instagram API", "Web3.js"] },
  { items: ["PostgreSQL", "MySQL", "Docker", "Nx", "Git"] },
];

export default function Stack({ lang }: { lang: Lang }) {
  const text = t(lang).stack;
  const featuredProjects = useMemo(() => getFeatured(lang), [lang]);
  const [active, setActive] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const board = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLElement>(null);
  const project = featuredProjects[active];
  const steps = featuredProjects.length;

  // Pinned only where .pin-steps makes the section tall; elsewhere the buttons do the work.
  const room = () => track.current!.offsetHeight - window.innerHeight;
  const isPinned = () => room() > window.innerHeight;

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress }) => {
        if (track.current && isPinned()) setActive(Math.min(steps - 1, Math.floor(progress * steps)));
      },
    });
    return () => trigger.kill();
  }, [steps]);

  const pick = (i: number) => {
    setActive(i);
    if (isPinned()) window.scrollTo({ top: track.current!.offsetTop + ((i + 0.5) / steps) * room(), behavior: "instant" });
  };

  const measure = useCallback(() => {
    const root = board.current;
    if (!root) return;
    const origin = root.getBoundingClientRect();
    const rows = layers
      .map((layer) =>
        layer.items
          .filter((t) => featuredProjects[active].technologies.includes(t))
          .map((t) => root.querySelector<HTMLElement>(`[data-tech="${t}"]`)!.getBoundingClientRect())
      )
      .filter((row) => row.length > 0);
    const next: string[] = [];
    rows.slice(1).forEach((row, i) =>
      rows[i].forEach((a) =>
        row.forEach((b) => {
          const x1 = a.left + a.width / 2 - origin.left;
          const y1 = a.bottom - origin.top;
          const x2 = b.left + b.width / 2 - origin.left;
          const y2 = b.top - origin.top;
          const bend = (y2 - y1) / 2;
          next.push(`M${x1} ${y1}C${x1} ${y1 + bend} ${x2} ${y2 - bend} ${x2} ${y2}`);
        })
      )
    );
    setLines(next);
  }, [active, featuredProjects]);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (board.current) observer.observe(board.current);
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <section ref={track} id="stack" className="pin-steps bg-navy text-mist">
      <div className="pin-inner">
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:h-full lg:grid-cols-[minmax(0,23rem)_1fr] lg:content-center lg:gap-20 lg:py-20">
          <div>
            <h2 className="text-4xl leading-[1.05] text-ivory sm:text-6xl"><Clauses parts={text.heading} /></h2>
            <p className="mt-6 text-lg leading-relaxed">{text.intro}</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-1 lg:block" role="group" aria-label={text.pick}>
              {featuredProjects.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => pick(i)}
                  className={`flex cursor-pointer items-center gap-3 py-2 font-display text-lg font-medium transition-colors lg:text-2xl ${
                    i === active ? "text-ivory" : "hover:text-ivory"
                  }`}
                >
                  <span className={`h-3 w-3 rounded-full border-2 transition-colors ${i === active ? "border-amber bg-amber" : "border-mist"}`} />
                  {p.title}
                </button>
              ))}
            </div>
          </div>

        <div ref={board} className="relative self-center">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            {lines.map((d) => (
              <path key={d} d={d} pathLength={1} className="trace" fill="none" stroke="var(--color-electric)" strokeWidth={2} />
            ))}
          </svg>
          {layers.map((layer, row) => (
            <div key={text.layers[row]} className="grid gap-3 pb-12 last:pb-0">
              <h3 className="relative w-fit bg-navy pr-2 text-base font-medium! tracking-normal! text-mist">{text.layers[row]}</h3>
              <ul className="flex flex-wrap gap-3 sm:gap-4">
                {layer.items.map((t) => {
                  const on = project.technologies.includes(t);
                  return (
                    <li
                      key={t}
                      data-tech={t}
                      className={`relative border px-3.5 py-2 font-display font-medium transition-colors duration-300 sm:px-5 sm:py-3 sm:text-lg ${
                        on ? "border-electric bg-navy-deep text-ivory" : "border-navy-line bg-navy text-mist"
                      }`}
                    >
                      {t}
                      {on && <span className="sr-only">{text.usedIn(project.title)}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
