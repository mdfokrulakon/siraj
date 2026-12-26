import type { Locale } from "@/config/site";
const text = {
  en: {
    about: ["SIRAJ is built by Md Fokrul Akon, so that he and others can learn and study with useful information in one place.","It was built with AI assistance and is an early version. The religious content has not yet been reviewed by a scholar, so please check important matters with a qualified person."],
    privacy: ["SIRAJ has no accounts, ads, donations or added analytics.","Your theme, bookmarks, reading place, text size and prayer settings (including your location, if you choose to use it) are stored in your own browser. Clearing your browser data removes them.","Searches are sent to the server as part of the page address. The hosting provider, Vercel, may keep technical logs such as IP addresses. Links to other sites follow their own privacy policies.","Last updated: 26 December 2026."],
    terms: ["SIRAJ is free and offered for learning, without any guarantee of accuracy or availability.","It does not give religious rulings. Confirm prayer, Sehri and Iftar times and calendar dates with your local mosque or authority.","Third-party content remains subject to its owners’ terms.","Last updated: 26 December 2026."],
    contact: ["Md Fokrul Akon. To ask a question or report a mistake, write to us."],
  },
  ar: {
    about: ["أنشأ Md Fokrul Akon موقع سراج ليتعلّم هو وغيره، وليجدوا المعلومات النافعة في مكان واحد.","بُني بمساعدة الذكاء الاصطناعي وهو نسخة أولية. لم يراجع أحد أهل العلم محتواه الديني بعد، فيُرجى التحقق من المسائل المهمة."],
    privacy: ["لا توجد في سراج حسابات ولا إعلانات ولا تبرعات ولا أدوات تحليل مضافة.","تُحفظ العلامات وموضع القراءة وحجم الخط والمظهر وإعدادات الصلاة (ومنها موقعك إن استخدمته) في متصفحك، ويزيلها مسح بيانات المتصفح.","تُرسل عبارات البحث إلى الخادم ضمن عنوان الصفحة. قد تحتفظ شركة الاستضافة Vercel بسجلات تقنية مثل عناوين IP. وللمواقع الخارجية سياساتها.","آخر تحديث: 26 ديسمبر 2026."],
    terms: ["سراج مجاني للتعلّم، دون ضمان للدقة أو التوفر.","لا يصدر فتاوى. تأكد من أوقات الصلاة والسحور والإفطار والتواريخ من الجهة المحلية.","يخضع محتوى الأطراف الأخرى لشروط أصحابه.","آخر تحديث: 26 ديسمبر 2026."],
    contact: ["Md Fokrul Akon. للسؤال أو الإبلاغ عن خطأ، راسلنا."],
  },
  bn: {
    about: ["Md Fokrul Akon সিরাজ তৈরি করেছেন, যাতে তিনি ও অন্যরা শিখতে ও পড়তে পারেন এবং দরকারি তথ্য এক জায়গায় পান।","এটি এআই-এর সহায়তায় তৈরি একটি প্রাথমিক সংস্করণ। ধর্মীয় বিষয়বস্তু এখনো কোনো আলেম পর্যালোচনা করেননি, তাই গুরুত্বপূর্ণ বিষয় যাচাই করে নিন।"],
    privacy: ["সিরাজে কোনো অ্যাকাউন্ট, বিজ্ঞাপন, অনুদান বা যোগ করা অ্যানালিটিক্স নেই।","থিম, বুকমার্ক, পড়ার স্থান, লেখার আকার ও নামাজের সেটিংস (ব্যবহার করলে আপনার অবস্থানসহ) আপনার ব্রাউজারে থাকে। ব্রাউজারের ডেটা মুছলে এগুলোও মুছে যায়।","অনুসন্ধানের শব্দ পাতার ঠিকানার সঙ্গে সার্ভারে যায়। হোস্টিং প্রতিষ্ঠান Vercel আইপি ঠিকানার মতো কারিগরি লগ রাখতে পারে। বাইরের সাইটের নিজস্ব নীতি প্রযোজ্য।","সর্বশেষ হালনাগাদ: ২৬ ডিসেম্বর ২০২৬।"],
    terms: ["সিরাজ শেখার জন্য বিনামূল্যে; নির্ভুলতা বা প্রাপ্যতার নিশ্চয়তা নেই।","এটি ফতোয়া দেয় না। নামাজ, সেহরি, ইফতারের সময় ও তারিখ স্থানীয় কর্তৃপক্ষের সঙ্গে মিলিয়ে নিন।","তৃতীয় পক্ষের বিষয়বস্তু তাদের শর্তাধীন।","সর্বশেষ হালনাগাদ: ২৬ ডিসেম্বর ২০২৬।"],
    contact: ["Md Fokrul Akon। প্রশ্ন বা ভুল জানাতে আমাদের লিখুন।"],
  },
};
export const infoPages = ["about","privacy","terms","contact"] as const;
export function Info({ page, locale }: { page: (typeof infoPages)[number]; locale: Locale }) {
  return (
    <div className="space-y-4">
      {text[locale][page].map((p) => <p key={p}>{p}</p>)}
      {page === "contact" && <p><a className="underline" dir="ltr" href="mailto:mdfokrulakon@gmail.com">mdfokrulakon@gmail.com</a></p>}
      {(page === "about" || page === "contact") && <p><a className="underline" dir="ltr" href="https://mdfokrulakon.github.io/">mdfokrulakon.github.io</a></p>}
    </div>
  );
}
