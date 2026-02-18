"use client";

import { useLocale } from "@/lib/locale";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-white/10 bg-bg px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-white">
              Discovery<span className="text-accent">KG</span>
            </h3>
            <p className="mt-2 text-sm text-muted">
              {t({
                en: "Discover the beauty of Kyrgyzstan",
                ru: "Откройте красоту Кыргызстана",
              })}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white">
              {t({ en: "Explore", ru: "Исследовать" })}
            </h4>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              <li>{t({ en: "Popular Places", ru: "Популярные места" })}</li>
              <li>{t({ en: "Lakes", ru: "Озёра" })}</li>
              <li>{t({ en: "Mountains", ru: "Горы" })}</li>
              <li>{t({ en: "Adventure", ru: "Приключения" })}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">
              {t({ en: "Contact", ru: "Контакты" })}
            </h4>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              <li>info@discoverykg.com</li>
              <li>+996 555 000 000</li>
              <li>Bishkek, Kyrgyzstan</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} DiscoveryKG. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
