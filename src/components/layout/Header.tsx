import Link from "next/link";
import { Menu, Search, User } from "lucide-react";
import { locales, modules, type Locale } from "@/config/site";
import { dict } from "@/i18n";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const links = [{ href: `/${locale}`, label: t.home }, ...modules.map((m, i) => ({ href: `/${locale}/${m}`, label: t.cards[i][0] }))];
  const item = "block whitespace-nowrap py-2 hover:text-accent hover:underline";
  return (
    <header className="border-b border-heritage/20">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 py-3">
        <Link href={`/${locale}`}><Logo /></Link>
        <nav className="hidden items-center gap-4 text-sm xl:flex">
          {links.slice(0, 7).map((l) => <Link key={l.href} href={l.href} className={item}>{l.label}</Link>)}
          <details className="relative"><summary className="cursor-pointer">{t.more}</summary>
            <div className="absolute end-0 z-10 rounded bg-surface p-3 shadow-lg">{links.slice(7).map((l) => <Link key={l.href} href={l.href} className={item}>{l.label}</Link>)}</div>
          </details>
        </nav>
        <div className="flex items-center gap-1">
          <Link href={`/${locale}/search`} aria-label={t.search} className="p-2"><Search size={18} /></Link>
          <ThemeToggle label={t.theme} />
          <Link href={`/${locale}/account`} aria-label={t.account} className="p-2"><User size={18} /></Link>
          <details className="xl:hidden"><summary aria-label={t.menu} className="list-none p-2"><Menu size={20} /></summary>
            <nav className="absolute inset-x-0 z-10 bg-surface px-6 py-3 shadow-lg">{links.map((l) => <a key={l.href} href={l.href} className={item}>{l.label}</a>)}</nav>
          </details>
        </div>
        <nav aria-label={t.language} className="flex w-full justify-end gap-3 text-sm">
          {locales.map((l) => <a key={l} href={`/${l}`} lang={l} aria-current={l === locale ? "true" : undefined} className="aria-[current]:font-bold aria-[current]:underline">{{ en: "English", ar: "العربية", bn: "বাংলা" }[l]}</a>)}
        </nav>
      </div>
    </header>
  );
}
