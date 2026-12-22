import { t, type Lang } from "../i18n";
import PMark from "./PMark";

export default function Footer({ lang }: { lang: Lang }) {
  const text = t(lang).footer;
  return (
    <footer className="bg-navy text-mist">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-navy-line py-10">
          <p className="flex items-center gap-4 font-display text-lg font-bold text-ivory">
            <PMark className="h-9 w-auto" />
            Peter to better
          </p>
          <button
            type="button"
            data-dot-toggle
            data-rest={text.rest}
            data-wake={text.wake}
            suppressHydrationWarning
            className="link cursor-pointer"
          >
            {text.rest}
          </button>
          <p>&copy; {new Date().getFullYear()} Peter Chen</p>
        </div>
      </div>
    </footer>
  );
}
