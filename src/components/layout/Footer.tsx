import Link from "next/link";
import { locales, modules, pages, type Locale } from "@/config/site";
import { dict } from "@/i18n";
import { Logo } from "../ui/Logo";

export function Footer({ locale }: { locale: Locale }) {
  const t = dict(locale);
  return (
    <footer className="bg-emerald py-12 text-ivory">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div><Logo /><p className="mt-3 text-soft">{t.tagline}</p></div>
        <ul>{modules.map((m, i) => <li key={m}><Link href={`/${locale}/${m}`}>{t.cards[i][0]}</Link></li>)}</ul>
        <ul>{pages.slice(2).map((p, i) => <li key={p}><Link href={`/${locale}/${p}`}>{t.pages[i]}</Link></li>)}
          <li className="mt-4 flex gap-3">{locales.map((l) => <a key={l} href={`/${l}`} lang={l}>{l.toUpperCase()}</a>)}</li></ul>
      </div>
      <p className="wrap mt-8 text-sm">© {new Date().getFullYear()} SIRAJ · <a className="underline" href="https://github.com/mdfokrulakon/siraj/issues" rel="noopener noreferrer">{{ en: "Report a mistake", ar: "الإبلاغ عن خطأ", bn: "ভুল জানান" }[locale]}</a></p>
    </footer>
  );
}
