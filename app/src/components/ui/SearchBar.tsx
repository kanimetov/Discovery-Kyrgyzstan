"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { searchPlaces, getPopularPlaces, type Place } from "@/lib/data";
import { useLocale } from "@/lib/locale";

export default function SearchBar({ size = "lg" }: { size?: "lg" | "sm" }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<Place[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { t } = useLocale();

  useEffect(() => {
    if (query.length >= 2) {
      setResults(searchPlaces(query));
      setOpen(true);
    } else if (query.length === 0 && open) {
      setResults(getPopularPlaces());
    } else {
      setResults([]);
    }
  }, [query, open]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const go = (slug: string) => {
    setOpen(false);
    setQuery("");
    router.push(`/places/${slug}`);
  };

  const isLg = size === "lg";

  return (
    <div ref={ref} className="relative w-full max-w-2xl">
      <div
        className={`flex items-center gap-3 rounded-full border border-white/20 bg-black/50 backdrop-blur-md transition focus-within:border-accent ${
          isLg ? "px-6 py-4" : "px-4 py-2.5"
        }`}
      >
        <Search className={`text-muted ${isLg ? "h-5 w-5" : "h-4 w-4"}`} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder={t({
            en: "Search places, mountains, lakes...",
            ru: "Поиск мест, горы, озёра...",
          })}
          className={`w-full bg-transparent text-white placeholder-muted outline-none ${
            isLg ? "text-lg" : "text-sm"
          }`}
        />
        {query && (
          <button onClick={() => { setQuery(""); setResults([]); }}>
            <X className="h-4 w-4 text-muted hover:text-white" />
          </button>
        )}
      </div>

      {open && (results.length > 0 || query.length === 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-bg-card/95 shadow-2xl backdrop-blur-xl">
          {query.length < 2 && (
            <p className="px-4 pt-3 text-xs font-medium uppercase tracking-wider text-muted">
              {t({ en: "Trending", ru: "Популярное" })}
            </p>
          )}
          <ul className="max-h-80 overflow-y-auto py-2">
            {(results.length > 0 ? results : getPopularPlaces()).map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => go(p.slug)}
                  className="flex w-full items-center gap-4 px-4 py-3 text-left transition hover:bg-white/5"
                >
                  <img
                    src={p.poster}
                    alt={t(p.name)}
                    className="h-12 w-18 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-medium text-white">{t(p.name)}</p>
                    <p className="text-xs text-muted">{t(p.region)}</p>
                  </div>
                  <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs text-accent">
                    {p.rating}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
