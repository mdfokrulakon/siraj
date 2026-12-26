"use client";
import { useEffect, useState } from "react";
const labels = { en: ["Go to Ayah","Arabic text size"], ar: ["اذهب إلى الآية","حجم الخط"], bn: ["আয়াতে যান","আরবি লেখার আকার"] };
export function ReadingTools({ locale, count }: { locale: keyof typeof labels; count: number }) {
  const [size, setSize] = useState(30);
  const apply = (n: number) => {
    setSize(n);
    document.documentElement.style.setProperty("--ayah", `${n}px`);
    try { localStorage.setItem("siraj-size", String(n)); } catch {}
  };
  useEffect(() => {
    const id = setTimeout(() => { try { const n = Number(localStorage.getItem("siraj-size")); if (n >= 22 && n <= 54) apply(n); } catch {} });
    return () => clearTimeout(id);
  }, []);
  return (
    <div className="mt-4 flex flex-wrap items-center gap-4">
      <label>{labels[locale][0]} <input type="number" min={1} max={count} className="w-20 rounded border border-gold bg-bg p-1"
        onKeyDown={(e) => { const n = Number(e.currentTarget.value); if (e.key === "Enter" && n >= 1 && n <= count) location.hash = `ayah-${n}`; }} /></label>
      <span>{labels[locale][1]} {[-4, 4].map((d) => <button key={d} type="button" onClick={() => apply(Math.min(54, Math.max(22, size + d)))} className="mx-1 rounded border border-gold px-3">{d < 0 ? "A−" : "A+"}</button>)}</span>
    </div>
  );
}
