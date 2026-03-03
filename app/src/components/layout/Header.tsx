"use client";

import Link from "next/link";
import { Globe, User, Map } from "lucide-react";
import { useLocale } from "@/lib/locale";

export default function Header() {
  const { lang, toggle } = useLocale();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold tracking-tight text-white">
          Discovery<span className="text-accent">KG</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/map"
            className="flex items-center gap-1.5 text-sm text-white/80 transition hover:text-white"
          >
            <Map className="h-4 w-4" />
            {lang === "en" ? "Map" : "Карта"}
          </Link>
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
          >
            <Globe className="h-4 w-4" />
            {lang === "en" ? "RU" : "EN"}
          </button>

          <button className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-black transition hover:bg-accent-hover">
            <User className="h-4 w-4" />
            {lang === "en" ? "Sign in" : "Войти"}
          </button>
        </div>
      </nav>
    </header>
  );
}
