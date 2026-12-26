export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true" fill="none" stroke="#C6A15B" strokeWidth="1.8">
        <rect x="8" y="8" width="24" height="24" /><rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" />
        <path d="M20 11c6 7 6 14 0 17-6-3-6-10 0-17Z" fill="#C6A15B" stroke="none" />
      </svg>
      <span className="font-semibold tracking-wide">SIRAJ</span>
      <span lang="ar" dir="rtl" className="arabic text-xl">سِرَاج</span>
    </span>
  );
}
