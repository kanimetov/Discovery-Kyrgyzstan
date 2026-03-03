"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Mountain,
  Waves,
  Landmark,
  Compass,
  Snowflake,
} from "lucide-react";
import { type Place, type Category, categories } from "@/lib/data";
import { useLocale } from "@/lib/locale";

const icons: Record<Category, React.ReactNode> = {
  lakes: <Waves className="h-3.5 w-3.5" />,
  mountains: <Mountain className="h-3.5 w-3.5" />,
  cultural: <Landmark className="h-3.5 w-3.5" />,
  adventure: <Compass className="h-3.5 w-3.5" />,
  winter: <Snowflake className="h-3.5 w-3.5" />,
};

interface MapSidebarProps {
  places: Place[];
  activeCategory: Category | null;
  onCategoryChange: (cat: Category | null) => void;
  activePlace: string | null;
  onPlaceSelect: (id: string | null) => void;
}

export default function MapSidebar({
  places,
  activeCategory,
  onCategoryChange,
  activePlace,
  onPlaceSelect,
}: MapSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { t } = useLocale();

  return (
    <div className="relative flex h-full">
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 380, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="flex h-full flex-col overflow-hidden border-r border-white/10 bg-bg"
          >
            <div className="border-b border-white/10 p-4">
              <h2 className="text-lg font-semibold text-white">
                {t({ en: "Explore Places", ru: "Исследуйте места" })}
              </h2>
              <p className="mt-1 text-xs text-white/50">
                {t({
                  en: `${places.length} destinations`,
                  ru: `${places.length} направлений`,
                })}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <button
                  onClick={() => onCategoryChange(null)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    activeCategory === null
                      ? "bg-accent text-black"
                      : "bg-white/10 text-white/60 hover:bg-white/20"
                  }`}
                >
                  {t({ en: "All", ru: "Все" })}
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => onCategoryChange(c.id)}
                    className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition ${
                      activeCategory === c.id
                        ? "bg-accent text-black"
                        : "bg-white/10 text-white/60 hover:bg-white/20"
                    }`}
                  >
                    {icons[c.id]}
                    {t(c.label)}
                  </button>
                ))}
              </div>
            </div>

            <div className="hide-scrollbar flex-1 overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {places.map((place) => (
                  <motion.div
                    key={place.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <button
                      onClick={() => onPlaceSelect(place.id)}
                      className={`flex w-full items-start gap-3 border-b border-white/5 p-3 text-left transition hover:bg-white/5 ${
                        activePlace === place.id ? "bg-white/10" : ""
                      }`}
                    >
                      <img
                        src={place.poster}
                        alt={t(place.name)}
                        className="h-16 w-20 flex-shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-medium text-white">
                          {t(place.name)}
                        </h3>
                        <div className="mt-0.5 flex items-center gap-1 text-xs text-white/50">
                          <MapPin className="h-3 w-3" />
                          {t(place.region)}
                        </div>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="flex items-center gap-0.5 text-xs text-amber-400">
                            <Star className="h-3 w-3 fill-amber-400" />
                            {place.rating}
                          </span>
                          <Link
                            href={`/places/${place.slug}`}
                            className="text-xs text-accent hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {t({ en: "Details", ru: "Подробнее" })}
                          </Link>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-4 z-10 flex h-8 w-8 items-center justify-center rounded-r-lg bg-bg-card border border-l-0 border-white/10 text-white/60 transition hover:bg-bg-hover hover:text-white"
        style={{ left: collapsed ? 0 : 380 }}
      >
        {collapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
