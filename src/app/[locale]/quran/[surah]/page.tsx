import Link from "next/link";
import { notFound } from "next/navigation";
import quran from "@/data/quran.json";
import { ui } from "@/lib";
import { ReadingTools } from "@/components/ReadingTools";
import { AyahActions } from "@/components/Saved";
import type { Locale } from "@/config/site";

export const generateStaticParams = () => quran.map((s) => ({ surah: String(s.n) }));
export default async function Page({ params }: { params: Promise<{ locale: string; surah: string }> }) {
  const { locale, surah } = (await params) as { locale: Locale; surah: string };
  const s = quran.find((x) => String(x.n) === surah);
  if (!s) notFound();
  const t = ui(locale);
  return (
    <article className="wrap max-w-3xl py-12">
      <h1 className="text-4xl font-semibold">{s.n}. {s.en} <span lang="ar" dir="rtl" className="arabic">{s.ar}</span></h1>
      <p className="mt-2 text-sm">{t.source}</p>
      <ReadingTools locale={locale} count={s.v.length} />
      <ol>{s.v.map((text, i) => (
        <li key={i} id={`ayah-${i + 1}`} className="border-b border-heritage/20 py-6">
          <p lang="ar" dir="rtl" className="arabic leading-loose [font-size:var(--ayah,30px)]">{text} <span className="text-base">({i + 1})</span></p>
          <AyahActions id={`${s.n}:${i + 1}`} locale={locale} text={text} />
        </li>))}</ol>
      <nav className="mt-6 flex justify-between underline">
        {s.n > 1 ? <Link href={`/${locale}/quran/${s.n - 1}`}>{t.prev}</Link> : <span />}
        {s.n < 114 && <Link href={`/${locale}/quran/${s.n + 1}`}>{t.next}</Link>}
      </nav>
    </article>
  );
}
