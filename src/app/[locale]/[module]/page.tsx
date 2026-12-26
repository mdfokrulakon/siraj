import { modules, pages, type Locale } from "@/config/site";
import { dict } from "@/i18n";
import { Info, infoPages } from "@/components/Info";
import { Content } from "@/components/Content";

export const dynamicParams = false;
export const generateStaticParams = () => [...modules, ...pages].filter((m) => !["search","quran","prayer","islamic-calendar"].includes(m)).map((module) => ({ module }));

export default async function Page({ params }: { params: Promise<{ locale: string; module: string }> }) {
  const { locale, module } = await params;
  const t = dict(locale as Locale);
  const titles = [...t.cards.map((c) => c[0]), t.search, t.account, ...t.pages];
  const title = titles[[...modules, ...pages].findIndex((m) => m === module)];
  return (
    <section className="wrap max-w-3xl py-16">
      <h1 className="mb-4 text-4xl font-semibold">{title}</h1>
      {["hadith","duas","academy","seerah","names-of-allah"].includes(module) ? <Content module={module} locale={locale as Locale} /> : infoPages.some((p) => p === module) ? <Info page={module as (typeof infoPages)[number]} locale={locale as Locale} /> : <p>{module === "editorial" ? t.policy : t.soonText}</p>}
    </section>
  );
}
