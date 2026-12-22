import { htmlLang, t, type Lang } from "../i18n";

const FEED = "https://peter-to-better.com/rss.xml";

type Post = { title: string; link: string; date: string };

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();

/** Latest posts from the blog's feed, refreshed hourly. The section hides itself if the feed is down. */
async function latestPosts(): Promise<Post[]> {
  try {
    const res = await fetch(FEED, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const field = (item: string, tag: string) => decode(item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? "");
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => ({ title: field(item, "title"), link: field(item, "link"), date: field(item, "pubDate") }))
      .filter((p) => p.title && p.link.startsWith("https://peter-to-better.com/"))
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .slice(0, 4);
  } catch {
    return [];
  }
}

export default async function Writing({ lang }: { lang: Lang }) {
  const text = t(lang).writing;
  const posts = await latestPosts();
  if (posts.length === 0) return null;

  return (
    <section id="writing" className="bg-sheet">
      <div className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 className="text-4xl leading-[1.05] text-navy sm:text-5xl">{text.heading}</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed">{text.intro}</p>
          <p className="mt-5">
            <a href="https://peter-to-better.com/archives/" className="link font-semibold text-electric-dark">
              {text.all}
            </a>
          </p>
        </div>
        <ul className="border-t border-line">
          {posts.map((p) => (
            <li key={p.link} className="border-b border-line">
              <a href={p.link} className="group flex flex-col gap-1.5 py-6">
                <span lang="zh-TW" className="font-display text-xl font-bold leading-snug text-navy transition-colors group-hover:text-electric-dark">
                  {p.title}
                </span>
                <time dateTime={new Date(p.date).toISOString()} className="text-muted">
                  {new Date(p.date).toLocaleDateString(htmlLang[lang], { dateStyle: "long", timeZone: "Asia/Taipei" })}
                </time>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
