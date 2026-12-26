import { modules, pages, type Locale } from "@/config/site";
import { dict } from "@/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => [...modules, ...pages].map((module) => ({ module }));

export default async function Page({ params }: { params: Promise<{ locale: string; module: string }> }) {
  const { locale, module } = await params;
  const t = dict(locale as Locale);
  const titles = [...t.cards.map((c) => c[0]), t.search, t.account, ...t.pages];
  const title = titles[[...modules, ...pages].findIndex((m) => m === module)];
  return (
    <section className="wrap py-24">
      <h1 className="mb-4 text-4xl font-semibold">{title}</h1>
      <p className="max-w-2xl">{module === "editorial" ? t.policy : t.soonText}</p>
    </section>
  );
}
