import { connection } from "next/server";
import { ui } from "@/lib";
import { dict } from "@/i18n";
import type { Locale } from "@/config/site";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  await connection();
  const now = new Date();
  const fmt = (cal: string) => new Intl.DateTimeFormat(`${locale}-u-ca-${cal}`, { dateStyle: "full", timeZone: "Asia/Dhaka" }).format(now);
  const t = ui(locale);
  const part = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", timeZone: "Asia/Dhaka" });
  const events = ([[9, 1, "Ramadan", "رمضان", "রমজান"], [10, 1, "Eid al-Fitr", "عيد الفطر", "ঈদুল ফিতর"], [12, 10, "Eid al-Adha", "عيد الأضحى", "ঈদুল আযহা"]] as const).map(([m, d, ...names]) => {
    for (let i = 0; i < 400; i++) {
      const date = new Date(now.getTime() + i * 86400000);
      const p = Object.fromEntries(part.formatToParts(date).map((x) => [x.type, x.value]));
      if (Number(p.month) === m && Number(p.day) === d) return { name: names[{ en: 0, ar: 1, bn: 2 }[locale]], date };
    }
    return null;
  });
  return <section className="wrap py-24"><h1 className="mb-6 text-4xl font-semibold">{dict(locale).cards[7][0]}</h1>
    <h2>{t.hijri} (Dhaka)</h2><p className="my-3 text-3xl text-accent">{fmt("islamic-umalqura")}</p><p>{fmt("gregory")}</p><ul className="mt-8">{events.map((e) => e && <li key={e.name} className="border-b border-heritage/20 py-3">{e.name}: {new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Asia/Dhaka" }).format(e.date)}</li>)}</ul><p className="mt-6 text-sm">{t.note}</p></section>;
}
