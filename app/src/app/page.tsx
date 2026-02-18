"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import HeroSection from "@/components/place/HeroSection";
import PlaceRow from "@/components/place/PlaceRow";
import CategoryChips from "@/components/ui/CategoryChips";
import {
  getPopularPlaces,
  getPlacesByCategory,
  categories,
  type Category,
} from "@/lib/data";
import { useLocale } from "@/lib/locale";

export default function Home() {
  const { t, lang } = useLocale();
  const [started, setStarted] = useState(false);
  const [filter, setFilter] = useState<Category | null>(null);

  return (
    <AnimatePresence mode="wait">
      {!started ? (
        <motion.div
          key="welcome"
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <BackgroundPaths
            title={lang === "en" ? "Discover Kyrgyzstan" : "Откройте Кыргызстан"}
            subtitle={
              lang === "en"
                ? "Untouched peaks, crystal lakes, and the spirit of the ancient Silk Road — all in one place. Your adventure starts here."
                : "Нетронутые вершины, кристальные озёра и дух древнего Шёлкового пути — всё в одном месте. Ваше приключение начинается здесь."
            }
            buttonText={lang === "en" ? "Start Exploring" : "Начать путешествие"}
            onStart={() => setStarted(true)}
          />
        </motion.div>
      ) : (
        <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <HeroSection />

          <section className="-mt-32 relative z-10 space-y-8 pb-16">
            <div className="px-6">
              <CategoryChips active={filter} onSelect={setFilter} />
            </div>

            {filter ? (
              <PlaceRow
                title={t(categories.find((c) => c.id === filter)!.label)}
                places={getPlacesByCategory(filter)}
              />
            ) : (
              <>
                <PlaceRow
                  title={t({
                    en: "Popular Destinations",
                    ru: "Популярные направления",
                  })}
                  places={getPopularPlaces()}
                />
                {categories.map((cat) => (
                  <PlaceRow
                    key={cat.id}
                    title={t(cat.label)}
                    places={getPlacesByCategory(cat.id)}
                  />
                ))}
              </>
            )}
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
