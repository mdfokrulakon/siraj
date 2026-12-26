import Link from "next/link";
import quran from "@/data/quran.json";
export function SurahList({ locale, query = "" }: { locale: string; query?: string }) {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9\u0621-\u064A]/g, "");
  const q = clean(query);
  const list = quran.filter((s) => !q || String(s.n) === q || clean(s.en).includes(q) || clean(s.ar).includes(q));
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => (
      <li key={s.n} className="border-b border-heritage/20">
        <Link href={`/${locale}/quran/${s.n}`} className="flex justify-between gap-3 py-3 hover:bg-surface">
          <span>{s.n}. {s.en} ({s.v.length})</span><span lang="ar" dir="rtl" className="arabic">{s.ar}</span>
        </Link></li>))}</ul>
  );
}
