import Link from "next/link";
import quran from "@/data/quran.json";
import type { Locale } from "@/config/site";
import { Names } from "./Names";

type T = [en: string, ar: string, bn: string];
type Group = [title: T, refs: string[]];
const i = { en: 0, ar: 1, bn: 2 } as const;
const topics: Record<string, Group[]> = {
  duas: [
    [["Good in both worlds","خير الدنيا والآخرة","দুনিয়া ও আখিরাতের কল্যাণ"],["2:201"]],
    [["Forgiveness","المغفرة","ক্ষমা প্রার্থনা"],["7:23","23:118"]],
    [["Guidance and knowledge","الهداية والعلم","হিদায়াত ও জ্ঞান"],["3:8","20:114","20:25","20:26","20:27","20:28"]],
    [["Family","الأسرة","পরিবার"],["14:40","17:24","25:74"]],
    [["Difficult times","عند الشدة","বিপদের সময়"],["2:286","21:87"]]],
  academy: [
    [["Prayer","الصلاة","সালাত"],["2:238","4:103","20:14"]],
    [["Fasting","الصيام","রোজা"],["2:183","2:184","2:185"]],
    [["Zakat","الزكاة","যাকাত"],["2:43","9:60"]],
    [["Hajj","الحج","হজ"],["3:97","22:27"]],
    [["Manners","الأخلاق","আদব"],["49:11","49:12"]],
    [["Parents","الوالدان","পিতা-মাতা"],["17:23","17:24"]]],
  seerah: [[["Muhammad ﷺ named in the Quran","ذكر محمد ﷺ في القرآن","কুরআনে মুহাম্মাদ ﷺ-এর নাম"],["3:144","33:40","47:2","48:29"]]],
  "names-of-allah": [[["Verses on the Beautiful Names","آيات الأسماء الحسنى","আল্লাহর সুন্দর নাম বিষয়ক আয়াত"],["7:180","59:22","59:23","59:24"]]],
};
const timeline: [string, T][] = [
  ["c. 570", ["Birth in Makkah","المولد في مكة","মক্কায় জন্ম"]],
  ["c. 610", ["First revelation","بدء الوحي","প্রথম ওহি"]],
  ["622", ["Hijrah to Madinah","الهجرة إلى المدينة","মদিনায় হিজরত"]],
  ["624", ["Battle of Badr","غزوة بدر","বদর যুদ্ধ"]],
  ["630", ["Conquest of Makkah","فتح مكة","মক্কা বিজয়"]],
  ["632", ["Passing of the Prophet ﷺ","وفاة النبي ﷺ","নবী ﷺ-এর ওফাত"]],
];
const note: T = ["Arabic verses for study. Commentary, translations and scholar-reviewed lessons are still to be added.","آيات للدراسة. لم تُضف بعد الشروح والدروس المراجعة.","অধ্যয়নের জন্য আরবি আয়াত। ব্যাখ্যা, অনুবাদ ও পর্যালোচিত পাঠ এখনো যুক্ত হয়নি।"];
const hadith: T = ["Hadith text is not hosted here yet. Read these collections on Sunnah.com.","لم تُضف نصوص الأحاديث بعد. اقرأ هذه المجموعات على Sunnah.com.","হাদিসের পাঠ এখনো এখানে নেই। Sunnah.com-এ সংকলনগুলো পড়ুন।"];
const books = [["bukhari","Sahih al-Bukhari"],["muslim","Sahih Muslim"],["abudawud","Sunan Abi Dawud"],["tirmidhi","Jami‘ at-Tirmidhi"],["nasai","Sunan an-Nasa’i"],["ibnmajah","Sunan Ibn Majah"]];

export function Content({ module, locale }: { module: string; locale: Locale }) {
  const n = i[locale];
  if (module === "hadith") return (<><p>{hadith[n]}</p><ul>{books.map(([slug, name]) => <li key={slug} className="border-b border-heritage/20 py-3"><a className="underline" href={`https://sunnah.com/${slug}`} rel="noopener noreferrer" target="_blank" lang="en">{name}</a></li>)}</ul></>);
  const groups = topics[module];
  if (!groups) return null;
  return (
    <>
      <p>{note[n]}</p>
      {module === "names-of-allah" && <Names locale={locale} />}
      {module === "seerah" && <ol className="my-6">{timeline.map(([y, e]) => <li key={y} className="border-s-2 border-gold py-2 ps-4"><bdi>{y}</bdi>: {e[n]}</li>)}</ol>}
      {groups.map(([title, refs]) => (
        <details key={title[0]} className="border-b border-heritage/20 py-4">
          <summary className="cursor-pointer text-xl font-semibold">{title[n]}</summary>
          {refs.map((ref) => { const [s, a] = ref.split(":").map(Number); return (
            <div key={ref} className="py-4">
              <p lang="ar" dir="rtl" className="arabic text-3xl leading-loose">{quran[s - 1].v[a - 1]}</p>
              <Link className="text-sm underline" href={`/${locale}/quran/${s}#ayah-${a}`}>{quran[s - 1].en} <bdi>{ref}</bdi></Link>
            </div>); })}
        </details>))}
    </>
  );
}
