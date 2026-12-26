import { SurahList } from "@/components/SurahList";
import { ui } from "@/lib";
import { dict } from "@/i18n";
import type { Locale } from "@/config/site";
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string | string[] }> };
export default async function Page({ params, searchParams }: Props) {
  const locale = (await params).locale as Locale;
  const raw = (await searchParams).q;
  const q = typeof raw === "string" ? raw.slice(0, 60) : "";
  return (
    <section className="wrap py-12">
      <h1 className="mb-6 text-4xl font-semibold">{dict(locale).search}</h1>
      <form className="mb-6 flex gap-2">
        <input name="q" defaultValue={q} aria-label={ui(locale).find} placeholder={ui(locale).find} className="w-full max-w-md rounded border border-gold bg-bg p-2" />
        <button className="rounded bg-heritage px-4 text-ivory">{dict(locale).search}</button>
      </form>
      <SurahList locale={locale} query={q} />
    </section>
  );
}
