"use client";
import { useEffect, useState } from "react";
import { CalculationMethod, Coordinates, Madhab, PrayerTimes, Qibla } from "adhan";

type Place = [name: string, lat: number, lng: number, tz: string];
const cities: Place[] = [["Dhaka",23.81,90.41,"Asia/Dhaka"],["Chattogram",22.36,91.78,"Asia/Dhaka"],["Sylhet",24.89,91.87,"Asia/Dhaka"],["Rajshahi",24.37,88.6,"Asia/Dhaka"],["Khulna",22.85,89.54,"Asia/Dhaka"],["Barishal",22.7,90.37,"Asia/Dhaka"],["Rangpur",25.74,89.25,"Asia/Dhaka"],["Mymensingh",24.75,90.41,"Asia/Dhaka"],["Cumilla",23.46,91.18,"Asia/Dhaka"],["Makkah",21.42,39.83,"Asia/Riyadh"],["London",51.51,-0.13,"Europe/London"],["New York",40.71,-74.01,"America/New_York"],["Jakarta",-6.21,106.85,"Asia/Jakarta"],["Istanbul",41.01,28.98,"Europe/Istanbul"]];
const methods = { Karachi: CalculationMethod.Karachi, "Muslim World League": CalculationMethod.MuslimWorldLeague, "Umm al-Qura": CalculationMethod.UmmAlQura, Egyptian: CalculationMethod.Egyptian, ISNA: CalculationMethod.NorthAmerica };
const keys = ["fajr","sunrise","dhuhr","asr","maghrib","isha"] as const;
type Labels = Record<"city"|"method"|"asr"|"locate"|"why"|"qibla"|"until"|"denied"|"mine", string>;

export function Prayer({ t, names, locale, month, wide }: { t: Labels; names: string[]; locale: string; month?: boolean; wide?: boolean }) {
  const [place, setPlace] = useState<Place>(cities[0]);
  const [method, setMethod] = useState<keyof typeof methods>("Karachi");
  const [hanafi, setHanafi] = useState(true);
  const [now, setNow] = useState<Date | null>(null);
  const [denied, setDenied] = useState(false);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(() => {
      try {
        const s = JSON.parse(localStorage.getItem("siraj-prayer") ?? "");
        setPlace(s.place); setMethod(s.method); setHanafi(s.hanafi);
      } catch {}
      tick();
    });
    const id = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  const [name, lat, lng, tz] = place;
  const remember = (p: Place, m = method, h = hanafi) => {
    setPlace(p); setMethod(m); setHanafi(h);
    try { localStorage.setItem("siraj-prayer", JSON.stringify({ place: p, method: m, hanafi: h })); } catch {}
  };
  const time = (d: Date) => d.toLocaleTimeString(locale, { timeZone: tz, hour: "numeric", minute: "2-digit" });
  const coords = new Coordinates(lat, lng);
  const calc = (offset: number) => {
    const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(now!).split("-").map(Number);
    const p = methods[method]();
    p.madhab = hanafi ? Madhab.Hanafi : Madhab.Shafi;
    return new PrayerTimes(coords, new Date(y, m - 1, d + offset), p);
  };
  const today = now && calc(0);
  let next = -1, at: Date | null = null;
  if (now && today) {
    next = keys.findIndex((k) => k !== "sunrise" && today[k] > now);
    at = next >= 0 ? today[keys[next]] : calc(1).fajr;
    if (next < 0) next = 0;
  }
  const left = at && now ? new Date(at.getTime() - now.getTime()).toISOString().slice(11, 19) : "";
  const locate = () => navigator.geolocation?.getCurrentPosition(
    ({ coords: c }) => { setDenied(false); remember([t.mine, c.latitude, c.longitude, Intl.DateTimeFormat().resolvedOptions().timeZone]); },
    () => setDenied(true));
  const field = "w-full rounded border border-gold bg-bg p-2 text-ink";
  return (
    <div className={wide ? "mt-4 grid gap-8 md:grid-cols-2" : "space-y-3"}>
      <div className="space-y-3">
      <label className="block">{t.city}<select className={field} value={name} onChange={(e) => remember(cities.find((c) => c[0] === e.target.value)!)}>
        {name === t.mine && <option>{t.mine}</option>}{cities.map((c) => <option key={c[0]}>{c[0]}</option>)}</select></label>
      <label className="block">{t.method}<select className={field} value={method} onChange={(e) => remember(place, e.target.value as keyof typeof methods)}>
        {Object.keys(methods).map((m) => <option key={m}>{m}</option>)}</select></label>
      <label className="block">{t.asr}<select className={field} value={hanafi ? "Hanafi" : "Shafi"} onChange={(e) => remember(place, method, e.target.value === "Hanafi")}><option>Hanafi</option><option>Shafi</option></select></label>
      <button type="button" onClick={locate} className="rounded border border-gold px-4 py-2">{t.locate}</button>
      <p className="text-sm">{denied ? t.denied : t.why}</p>
      </div>
      <div className="space-y-3">
      {at && <p className="text-xl">{names[next]} {t.until} <bdi>{left}</bdi></p>}
      <dl>{keys.map((k, i) => <div key={k} className="flex justify-between border-b border-gold/30 py-2"><dt>{names[i]}</dt>
        <dd>{today ? time(today[k]) : "…"}</dd></div>)}</dl>
      <p>{t.qibla}: {Qibla(coords).toFixed(1)}°</p>
      {month && now && <table className="w-full text-center"><caption className="my-3 font-semibold">{({ ar: "السحور والإفطار: ٣٠ يومًا", bn: "সেহরি ও ইফতার: ৩০ দিন" } as Record<string, string>)[locale] ?? "Sehri and Iftar: 30 days"}</caption>
        <thead><tr><th scope="col"><span className="sr-only">date</span></th><th scope="col">{({ ar: "نهاية السحور", bn: "সেহরি শেষ" } as Record<string, string>)[locale] ?? "Sehri ends"}</th><th scope="col">{({ ar: "الإفطار", bn: "ইফতার" } as Record<string, string>)[locale] ?? "Iftar"}</th></tr></thead>
        <tbody>{Array.from({ length: 30 }, (_, i) => { const p = calc(i); return <tr key={i} className="border-b border-gold/30"><th scope="row" className="py-1 font-normal">{p.dhuhr.toLocaleDateString(locale, { timeZone: tz, day: "numeric", month: "short" })}</th><td>{time(p.fajr)}</td><td>{time(p.maghrib)}</td></tr>; })}</tbody></table>}
      </div>
    </div>
  );
}
