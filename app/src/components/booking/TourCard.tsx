"use client";

import { Star, Users, Clock, CheckCircle } from "lucide-react";
import { type Tour, type Agency } from "@/lib/data";
import { useLocale } from "@/lib/locale";

interface Props {
  tour: Tour & { agency: Agency };
  onBook: (tour: Tour & { agency: Agency }) => void;
  onConsult: (agency: Agency) => void;
}

export default function TourCard({ tour, onBook, onConsult }: Props) {
  const { t } = useLocale();

  return (
    <div className="rounded-xl border border-white/10 bg-bg-card/80 p-5 backdrop-blur-sm transition hover:border-accent/30">
      {/* Agency header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-sm font-bold text-accent">
          {tour.agency.logo}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{tour.agency.name}</span>
            {tour.agency.verified && (
              <CheckCircle className="h-4 w-4 text-accent" />
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {tour.agency.rating}
            <span className="ml-1">({tour.agency.reviewCount})</span>
          </div>
        </div>
      </div>

      {/* Tour info */}
      <h4 className="mt-3 font-medium text-white">{t(tour.title)}</h4>
      <p className="mt-1 text-sm text-muted line-clamp-2">{t(tour.description)}</p>

      <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {t(tour.duration)}
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-3.5 w-3.5" /> max {tour.maxGroupSize}
        </span>
      </div>

      {/* What's included */}
      <div className="mt-3">
        <div className="flex flex-wrap gap-1.5">
          {t(tour.included).slice(0, 3).map((item) => (
            <span key={item} className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/60">
              {item}
            </span>
          ))}
          {t(tour.included).length > 3 && (
            <span className="text-xs text-accent">+{t(tour.included).length - 3}</span>
          )}
        </div>
      </div>

      {/* Price & actions */}
      <div className="mt-4 flex items-end justify-between">
        <div>
          <span className="text-xs text-muted">{t({ en: "from", ru: "от" })}</span>
          <div className="text-2xl font-bold text-white">
            ${tour.price}
            <span className="text-sm font-normal text-muted">/{t({ en: "person", ru: "чел" })}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onConsult(tour.agency)}
            className="rounded-lg border border-white/20 px-3 py-2 text-sm text-white transition hover:bg-white/10"
          >
            {t({ en: "Consult", ru: "Вопрос" })}
          </button>
          <button
            onClick={() => onBook(tour)}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black transition hover:bg-accent-hover"
          >
            {t({ en: "Book Now", ru: "Забронировать" })}
          </button>
        </div>
      </div>
    </div>
  );
}
