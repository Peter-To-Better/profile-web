import type { Lang } from "../i18n";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Hero from "./Hero";
import Navbar from "./Navbar";
import Stack from "./Stack";
import Work from "./Work";
import Writing from "./Writing";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Navbar lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <Work lang={lang} />
        <Stack lang={lang} />
        <About lang={lang} />
        <Writing lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
