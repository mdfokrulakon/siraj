"use client";
import { useEffect } from "react";
import { Moon } from "lucide-react";
export function ThemeToggle({ label }: { label: string }) {
  useEffect(() => {
    try { document.documentElement.dataset.theme = localStorage.getItem("theme") ?? "light"; } catch {}
  }, []);
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return <button type="button" onClick={toggle} aria-label={label} className="p-2"><Moon size={18} /></button>;
}
