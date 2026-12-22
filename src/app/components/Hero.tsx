"use client";

import { useEffect, useRef, useState } from "react";
import { t, type Lang } from "../i18n";
import { gsap } from "../lib/gsap";
import DraftStack, { DRAFTS, type Scene } from "./DraftStack";

/** Chinese lines are three characters long and can be set much larger. */
const size: Record<Lang, string> = {
  zh: "text-[clamp(3.4rem,min(8.6vw,16svh),8.5rem)] leading-[1.12]",
  en: "text-[clamp(2.9rem,min(6vw,14svh),6rem)] leading-none",
};

/** Scroll through the drafts first, hold on the finished P, then fly into it. */
const REFINED = 0.5;
const FLY = 0.57;
const LANDED = 0.82;

export default function Hero({ lang }: { lang: Lang }) {
  const copyText = t(lang).hero;
  const { lines } = copyText;
  const track = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene>({ draft: DRAFTS, zoom: 0, wake: () => {} });
  const [draft, setDraft] = useState(DRAFTS);

  // Whether the hero is pinned is decided in CSS (.pin-hero); measure it rather than repeat the query.
  const room = () => track.current!.offsetHeight - window.innerHeight;
  const isPinned = () => room() > window.innerHeight;

  useEffect(() => {
    const state = { p: 0 };
    const apply = () => {
      if (!track.current) return; // GSAP updates once more while cleaning up, after the section is gone
      const pinned = isPinned();
      const refined = pinned ? Math.min(state.p / REFINED, 1) : 1;
      const zoom = pinned ? Math.min(Math.max(0, (state.p - FLY) / (LANDED - FLY)), 1) : 0;
      scene.current.draft = 1 + refined * (DRAFTS - 1);
      scene.current.zoom = zoom;
      scene.current.wake();
      setDraft(Math.round(scene.current.draft));
      const fade = String(1 - Math.min(zoom * 4, 1));
      for (const el of [copy.current!, controls.current!]) {
        el.style.opacity = fade;
        el.style.visibility = fade === "0" ? "hidden" : "visible";
      }
    };
    const ctx = gsap.context(() => {
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: apply,
        scrollTrigger: { trigger: track.current, start: "top top", end: "bottom bottom", scrub: 0.5, onRefresh: apply },
      });
    });
    apply();
    return () => ctx.revert();
  }, []);

  const pick = (next: number) => {
    if (isPinned()) {
      const p = ((next - 1) / (DRAFTS - 1)) * REFINED;
      window.scrollTo({ top: track.current!.offsetTop + p * room(), behavior: "instant" });
    } else {
      scene.current.draft = next;
      scene.current.wake();
      setDraft(next);
    }
  };

  const done = (draft - 1) / (DRAFTS - 1);

  return (
    <section ref={track} id="top" className="pin-hero text-mist">
      <div className="pin-inner relative grid min-h-svh overflow-hidden bg-navy">
        <DraftStack scene={scene} label={copyText.canvas} />
        <div className="wrap pointer-events-none relative grid w-full grid-rows-[auto_minmax(16rem,1fr)] gap-4 pb-6 pt-22 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-1 lg:gap-10 lg:pb-12 lg:pt-20">
          <div ref={copy} className="lg:self-center">
            <h1 className={`whitespace-nowrap ${size[lang]}`}>
              {lines.map((line, i) => (
                <span
                  key={line}
                  className={`block transition-colors duration-500 ${done >= i * 0.45 ? "text-ivory" : "text-[#4a6284]"}`}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed sm:text-xl lg:mt-8">
              {copyText.intro}
            </p>
            <div className="pointer-events-auto mt-6 flex w-fit flex-wrap items-center gap-x-8 gap-y-4 lg:mt-9">
              <a href="#work" className="btn-arrow">
                {copyText.work}
              </a>
              <a href="#contact" className="link text-ivory">
                {copyText.contact}
              </a>
            </div>
          </div>

          <div className="flex min-h-0 flex-col">
            {/* The canvas fills the whole screen; this slot tells it where the P belongs. */}
            <div data-stage className="min-h-0 flex-1" />
            <div ref={controls} data-dot={copyText.dot} className="pointer-events-auto mx-auto w-full max-w-sm">
              <label className="block">
                <span className="flex items-baseline justify-between">
                  <span>
                    {copyText.draftBefore}{" "}
                    <span className="inline-block min-w-[1.3em] text-center font-display text-xl font-bold tabular-nums text-ivory">
                      {draft}
                    </span>{" "}
                    {copyText.draftAfter(DRAFTS)}
                  </span>
                  <span className="text-sm">{copyText.hint}</span>
                </span>
                <input
                  type="range"
                  min={1}
                  max={DRAFTS}
                  value={draft}
                  onChange={(e) => pick(Number(e.target.value))}
                  className="draft-range"
                  style={{ "--fill": `${done * 100}%` } as React.CSSProperties}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
