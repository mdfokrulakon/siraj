import { SurahList } from "@/components/SurahList";
import { dict } from "@/i18n";
import type { Locale } from "@/config/site";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return <section className="wrap py-12"><h1 className="mb-6 text-4xl font-semibold">{dict(locale).cards[0][0]}</h1><SurahList locale={locale} /></section>;
}
