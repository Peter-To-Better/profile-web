"use client";

import { useState } from "react";
import { t, type Lang } from "../i18n";
import Clauses from "./Clauses";

const EMAIL = "peterchen2017125@gmail.com";
const links = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/wei-ren-chen-47320235a/" },
  { label: "GitHub", href: "https://github.com/ShouShouRen" },
];
const field =
  "mt-2 w-full border border-navy-line bg-navy-deep px-4 py-3.5 text-ivory placeholder:text-mist/60 focus:border-electric focus:outline-none";

type Status = { kind: "idle" | "sending" | "sent" | "failed"; text?: string };

export default function Contact({ lang }: { lang: Lang }) {
  const text = t(lang).contact;
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    if (!data.name || !data.email || !data.message) {
      setStatus({ kind: "failed", text: text.missing });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) throw new Error(body.error);
      form.reset();
      setStatus({ kind: "sent", text: text.sent });
    } catch {
      setStatus({ kind: "failed", text: text.failed(EMAIL) });
    }
  }

  return (
    <section id="contact" className="bg-navy text-mist">
      <div className="wrap grid gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <h2 className="text-4xl leading-[1.05] text-ivory sm:text-6xl"><Clauses parts={text.heading} /></h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">{text.intro}</p>
          <ul className="mt-10 space-y-3 text-lg">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link break-words text-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={send} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block text-ivory">
              {text.name}
              <input type="text" name="name" autoComplete="name" required className={field} />
            </label>
            <label className="block text-ivory">
              {text.email}
              <input type="email" name="email" autoComplete="email" required className={field} />
            </label>
          </div>
          <label className="block text-ivory">
            {text.subject}
            <input type="text" name="subject" className={field} />
          </label>
          <label className="block text-ivory">
            {text.message}
            <textarea name="message" rows={6} required className={`${field} resize-y`} />
          </label>
          <div className="flex flex-wrap items-center gap-6">
            <button type="submit" disabled={status.kind === "sending"} className="btn-arrow">
              {status.kind === "sending" ? text.sending : text.send}
            </button>
            <p role="status" className={status.kind === "failed" ? "text-amber" : "text-ivory"}>
              {status.text}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
