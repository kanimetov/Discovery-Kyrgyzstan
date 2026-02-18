"use client";

import { heroVideoUrl } from "@/lib/data";
import { useLocale } from "@/lib/locale";
import SearchBar from "@/components/ui/SearchBar";

export default function HeroSection() {
  const { t } = useLocale();

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
      >
        <source src={heroVideoUrl} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="video-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1 className="text-5xl font-bold leading-tight text-white sm:text-7xl">
          {t({ en: "Discover", ru: "Откройте" })}{" "}
          <span className="text-accent">
            {t({ en: "Kyrgyzstan", ru: "Кыргызстан" })}
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/70 sm:text-xl">
          {t({
            en: "Explore breathtaking mountains, pristine lakes, and ancient Silk Road heritage",
            ru: "Исследуйте захватывающие горы, чистейшие озёра и древнее наследие Шёлкового пути",
          })}
        </p>

        <div className="mt-8 w-full max-w-2xl">
          <SearchBar size="lg" />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-10 w-6 rounded-full border-2 border-white/30 p-1">
            <div className="mx-auto h-2 w-1 rounded-full bg-white/60" />
          </div>
        </div>
      </div>
    </section>
  );
}
