"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Data = { last?: string; marks: string[] };
const KEY = "siraj-reading";
const load = (): Data => {
  try { const d = JSON.parse(localStorage.getItem(KEY) ?? ""); return { last: d.last, marks: d.marks ?? [] }; } catch { return { marks: [] }; }
};
const save = (d: Data) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
const labels = {
  en: ["Bookmark","Saved","I stopped here","Continue reading","Bookmarks","Nothing saved yet. Open a Surah and bookmark an Ayah. It stays on this device."],
  ar: ["حفظ","محفوظة","توقفت هنا","متابعة القراءة","العلامات","لا شيء محفوظ بعد. افتح سورة واحفظ آية. تبقى على هذا الجهاز."],
  bn: ["বুকমার্ক","সংরক্ষিত","এখানে থেমেছি","পড়া চালিয়ে যান","বুকমার্ক","এখনো কিছু সংরক্ষিত নেই। সূরা খুলে আয়াত বুকমার্ক করুন। এটি এই ডিভাইসেই থাকবে।"],
};
type L = keyof typeof labels;
function useData() {
  const [data, set] = useState<Data>({ marks: [] });
  useEffect(() => {
    const read = () => set(load());
    const first = setTimeout(read);
    window.addEventListener("siraj", read);
    return () => { clearTimeout(first); window.removeEventListener("siraj", read); };
  }, []);
  const update = (change: (d: Data) => Data) => { const next = change(load()); save(next); set(next); window.dispatchEvent(new Event("siraj")); };
  return [data, update] as const;
}
export function AyahActions({ id, locale, text }: { id: string; locale: L; text: string }) {
  const share = async () => {
    const [s, a] = id.split(":");
    const body = `${text}\n(Quran ${id}) ${location.origin}/${locale}/quran/${s}#ayah-${a}`;
    try { if (navigator.share) await navigator.share({ text: body }); else await navigator.clipboard.writeText(body); } catch {}
  };
  const [data, update] = useData();
  const t = labels[locale];
  const marked = data.marks.includes(id);
  return (
    <div className="mt-2 flex gap-4 text-sm underline">
      <button type="button" aria-pressed={marked} onClick={() => update((d) => ({ ...d, marks: d.marks.includes(id) ? d.marks.filter((m) => m !== id) : [...d.marks, id] }))}>{marked ? t[1] : t[0]}</button>
      <button type="button" aria-pressed={data.last === id} onClick={() => update((d) => ({ ...d, last: id }))}>{data.last === id ? "✓ " : ""}{t[2]}</button>
      <button type="button" onClick={share}>{{ en: "Share or copy", ar: "مشاركة أو نسخ", bn: "শেয়ার বা কপি" }[locale]}</button>
    </div>
  );
}
export function Journey({ locale }: { locale: L }) {
  const [data] = useData();
  const t = labels[locale];
  const link = (id: string) => { const [s, a] = id.split(":"); return <Link className="underline" href={`/${locale}/quran/${s}#ayah-${a}`}><bdi>{id}</bdi></Link>; };
  if (!data.last && !data.marks.length) return <p>{t[5]}</p>;
  return (
    <div className="space-y-3">
      {data.last && <p>{t[3]}: {link(data.last)}</p>}
      {data.marks.length > 0 && <><h3 className="font-semibold">{t[4]}</h3><ul className="flex flex-wrap gap-4">{data.marks.map((m) => <li key={m}>{link(m)}</li>)}</ul></>}
    </div>
  );
}
