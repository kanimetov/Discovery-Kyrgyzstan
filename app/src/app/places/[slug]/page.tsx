"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, Star, ArrowLeft, ImageIcon } from "lucide-react";
import { getPlaceBySlug, getToursByPlaceId, type Tour, type Agency } from "@/lib/data";
import { useLocale } from "@/lib/locale";
import TourCard from "@/components/booking/TourCard";
import BookingModal from "@/components/booking/BookingModal";
import ConsultModal from "@/components/booking/ConsultModal";

export default function PlacePage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useLocale();
  const slug = params.slug as string;

  const place = getPlaceBySlug(slug);
  const toursWithAgency = place ? getToursByPlaceId(place.id) : [];

  const [bookingTour, setBookingTour] = useState<(Tour & { agency: Agency }) | null>(null);
  const [consultAgency, setConsultAgency] = useState<Agency | null>(null);
  const [showGallery, setShowGallery] = useState(false);

  if (!place) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted">Place not found</p>
      </div>
    );
  }

  return (
    <>
      <div className="relative min-h-screen">
        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="fixed inset-0 h-full w-full object-cover"
          poster={place.poster}
        >
          <source src={place.heroVideo} type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="video-overlay-place fixed inset-0" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-16">
          {/* Back button */}
          <button
            onClick={() => router.push("/")}
            className="mb-6 flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {t({ en: "Back to all places", ru: "Назад ко всем местам" })}
          </button>

          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left: Place Info (3 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3"
            >
              {/* Category badge */}
              <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent capitalize">
                {place.category}
              </span>

              <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
                {t(place.name)}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/60">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {t(place.region)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {t(place.bestSeason)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {t(place.duration)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {place.rating}
                </span>
              </div>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
                {t(place.description)}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {place.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Photo gallery */}
              <div className="mt-8">
                <button
                  onClick={() => setShowGallery(!showGallery)}
                  className="mb-3 flex items-center gap-2 text-sm text-accent hover:text-accent-hover"
                >
                  <ImageIcon className="h-4 w-4" />
                  {t({
                    en: `${showGallery ? "Hide" : "Show"} Photos (${place.photos.length})`,
                    ru: `${showGallery ? "Скрыть" : "Показать"} фото (${place.photos.length})`,
                  })}
                </button>

                {showGallery && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="grid grid-cols-2 gap-3 sm:grid-cols-3"
                  >
                    {place.photos.map((photo, i) => (
                      <img
                        key={i}
                        src={photo}
                        alt={`${t(place.name)} photo ${i + 1}`}
                        className="h-40 w-full rounded-lg object-cover transition hover:opacity-80"
                      />
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Right: Tour Agencies (2 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h2 className="mb-4 text-xl font-semibold text-white">
                {t({ en: "Available Tours", ru: "Доступные туры" })}
                <span className="ml-2 text-sm font-normal text-muted">
                  ({toursWithAgency.length})
                </span>
              </h2>

              {toursWithAgency.length > 0 ? (
                <div className="space-y-4">
                  {toursWithAgency.map((tour) => (
                    <TourCard
                      key={tour.id}
                      tour={tour}
                      onBook={setBookingTour}
                      onConsult={setConsultAgency}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-bg-card/80 p-8 text-center backdrop-blur-sm">
                  <p className="text-muted">
                    {t({
                      en: "No tours available yet for this destination",
                      ru: "Туры для этого направления пока недоступны",
                    })}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {bookingTour && (
        <BookingModal tour={bookingTour} onClose={() => setBookingTour(null)} />
      )}
      {consultAgency && (
        <ConsultModal agency={consultAgency} onClose={() => setConsultAgency(null)} />
      )}
    </>
  );
}
