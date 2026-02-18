"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, MapPin, Clock } from "lucide-react";
import { type Place } from "@/lib/data";
import { useLocale } from "@/lib/locale";

export default function PlaceCard({ place }: { place: Place }) {
  const [hovered, setHovered] = useState(false);
  const { t } = useLocale();

  return (
    <Link href={`/places/${place.slug}`}>
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ scale: 1.05, zIndex: 10 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative h-44 w-72 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg sm:h-48 sm:w-80"
      >
        {/* Poster image */}
        <img
          src={place.poster}
          alt={t(place.name)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.1)" : "scale(1)" }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Rating badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-xs backdrop-blur-sm">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {place.rating}
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-base font-semibold text-white">{t(place.name)}</h3>
          <div className="mt-1 flex items-center gap-3 text-xs text-white/60">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {t(place.region)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {t(place.duration)}
            </span>
          </div>

          {/* Expanded info on hover */}
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={hovered ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
            className="mt-2 line-clamp-2 text-xs text-white/70"
          >
            {t(place.description)}
          </motion.p>
        </div>
      </motion.div>
    </Link>
  );
}
