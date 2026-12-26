import { Prayer } from "@/components/PrayerTimes";
import { ui } from "@/lib";
import { dict } from "@/i18n";
import type { Locale } from "@/config/site";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const d = dict(locale);
  return <section className="wrap max-w-xl py-12"><h1 className="mb-6 text-4xl font-semibold">{d.prayer}</h1><Prayer month t={ui(locale)} names={d.timetable} locale={locale} /></section>;
}
