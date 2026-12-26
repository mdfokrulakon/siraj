import Link from "next/link";
import { BookOpen, ScrollText, HandHeart, Clock, GraduationCap, Landmark, Sparkles, CalendarDays } from "lucide-react";
import { modules, type Locale } from "@/config/site";
import { dict } from "@/i18n";

const icons = [BookOpen, ScrollText, HandHeart, Clock, GraduationCap, Landmark, Sparkles, CalendarDays];
const h2 = "mb-6 text-2xl font-semibold text-accent md:text-3xl";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = dict(locale);
  return (
    <>
      <section className="wrap grid items-center gap-12 py-14 md:grid-cols-[3fr_2fr] md:py-24">
        <div>
          <h1 className="text-4xl font-semibold leading-tight md:text-6xl md:leading-tight">{t.headline}</h1>
          <p className="my-6 max-w-xl text-lg">{t.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/${locale}/quran`} className="rounded bg-heritage px-6 py-3 text-ivory">{t.explore}</Link>
            <Link href={`/${locale}/academy`} className="rounded border border-gold px-6 py-3">{t.learn}</Link>
          </div>
        </div>
        <div className="arch mx-auto grid aspect-[3/4] w-full max-w-72 place-items-center" aria-hidden="true">
          <span lang="ar" dir="rtl" className="arabic text-7xl text-soft">سِرَاج</span>
        </div>
      </section>
      <section className="bg-surface py-12"><div className="wrap max-w-3xl text-center">
        <h2 className={h2}>{t.reflection}</h2><p>{t.pending}</p>
      </div></section>
      <section className="wrap py-16">
        <h2 className={h2}>{t.modules}</h2>
        <ul className="grid gap-px bg-heritage/20 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => { const Icon = icons[i]; return (
            <li key={m} className="bg-bg"><Link href={`/${locale}/${m}`} className="block h-full p-6 hover:bg-surface">
              <Icon className="text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{t.cards[i][0]}</h3><p className="text-sm">{t.cards[i][1]}</p>
              <span className="mt-3 block text-sm underline">{t.open}</span>
            </Link></li>); })}
        </ul>
      </section>
      <section className="wrap grid gap-12 pb-16 md:grid-cols-2">
        <div><h2 className={h2}>{t.journey}</h2><p>{t.journeyText}</p>
          <ul className="mt-4 divide-y divide-heritage/20">{t.saved.map((s) => <li key={s} className="py-3">{s}</li>)}</ul></div>
        <div className="rounded-lg bg-emerald p-6 text-ivory">
          <h2 className="text-2xl font-semibold text-soft">{t.prayer}</h2>
          <p>{t.location}<br />{t.next}</p>
          <dl className="my-4">{t.timetable.map((p) => <div key={p} className="flex justify-between border-b border-gold/30 py-2"><dt>{p}</dt><dd>—</dd></div>)}</dl>
          <p className="text-sm">{t.prayerNote}</p>
          <Link href={`/${locale}/prayer`} className="mt-3 inline-block underline">{t.prayerLink}</Link>
        </div>
      </section>
      <section className="wrap pb-20"><h2 className={h2}>{t.academy}</h2>
        <ul>{t.courses.map((c) => <li key={c} className="flex flex-wrap items-center justify-between gap-2 border-t border-heritage/20 py-4">
          <div><h3 className="font-semibold">{c}</h3><p className="text-sm">{t.level} · {t.soon}</p></div>
          <Link href={`/${locale}/academy`} className="underline">{t.start}</Link></li>)}</ul>
      </section>
    </>
  );
}
