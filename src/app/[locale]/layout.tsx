import "@fontsource/inter/400.css"; import "@fontsource/inter/600.css";
import "@fontsource/amiri/400.css"; import "@fontsource/amiri/700.css";
import "@fontsource/noto-sans-bengali/400.css"; import "@fontsource/noto-sans-bengali/600.css";
import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, siteUrl, type Locale } from "@/config/site";
import { dict } from "@/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = dict(locale as Locale);
  const title = `SIRAJ: ${t.tagline}`;
  return { metadataBase: new URL(siteUrl), title, description: t.intro,
    alternates: { canonical: `/${locale}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
    openGraph: { title, description: t.intro, locale, type: "website" } };
}

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body><Header locale={locale as Locale} /><main>{children}</main><Footer locale={locale as Locale} /></body>
    </html>
  );
}
