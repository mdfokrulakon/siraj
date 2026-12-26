export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const locales = ["en", "ar", "bn"] as const;
export type Locale = (typeof locales)[number];
export const modules = ["quran","hadith","duas","prayer","academy","seerah","names-of-allah","islamic-calendar"] as const;
export const pages = ["search","account","about","editorial","privacy","terms","contact"] as const;
