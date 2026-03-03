"use client";

import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import { type Place } from "@/lib/data";
import { useLocale } from "@/lib/locale";

export default function MapPopupCard({ place }: { place: Place }) {
  const { t } = useLocale();

  return (
    <div className="w-[260px]">
      <div className="relative h-[140px] w-full overflow-hidden">
        <img
          src={place.poster}
          alt={t(place.name)}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs backdrop-blur-sm">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {place.rating}
        </div>
      </div>

      <div className="p-3">
        <h3 className="text-sm font-semibold text-white">{t(place.name)}</h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-white/50">
          <MapPin className="h-3 w-3" />
          {t(place.region)}
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/60">
          {t(place.description)}
        </p>
        <Link
          href={`/places/${place.slug}`}
          className="mt-3 block w-full rounded-lg bg-accent py-1.5 text-center text-xs font-medium text-black transition hover:bg-accent-hover"
        >
          {t({ en: "View Details", ru: "Подробнее" })}
        </Link>
      </div>
    </div>
  );
}
