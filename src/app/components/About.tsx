import Image from "next/image";
import { t, type Lang } from "../i18n";
import Clauses from "./Clauses";

export default function About({ lang }: { lang: Lang }) {
  const text = t(lang).about;
  return (
    <section id="about" className="wrap grid items-center gap-10 py-20 sm:py-28 md:grid-cols-[minmax(0,24rem)_1fr] md:gap-16 lg:gap-24">
      <Image
        src="/images/peter-portrait.webp"
        alt={text.photo}
        width={1200}
        height={1600}
        sizes="(max-width: 768px) 92vw, 24rem"
        className="w-full"
        data-dot={text.dot}
      />
      <div>
        <h2 className="text-4xl leading-[1.05] text-navy sm:text-6xl"><Clauses parts={text.heading} /></h2>
        <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed">
          {text.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {text.blogBefore}
            <a href="https://peter-to-better.com/" className="link font-semibold text-electric-dark">
              {text.blogLink}
            </a>
            {text.blogAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
