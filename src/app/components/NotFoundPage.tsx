import Link from "next/link";
import { localePath, t, type Lang } from "../i18n";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const text = t(lang).notFound;
  return (
    <>
      <title>{`${text.heading} | Peter Chen`}</title>
      <Navbar lang={lang} />
      <main id="main" className="bg-navy text-mist">
        <div className="wrap flex min-h-[calc(100svh-7rem)] flex-col items-start justify-center pb-16 pt-32">
          <h1 className="text-4xl leading-tight text-ivory sm:text-6xl">{text.heading}</h1>
          <p className="mt-6 text-lg">{text.intro}</p>
          <Link href={localePath(lang, "/")} className="btn-arrow mt-9">
            {text.home}
          </Link>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
