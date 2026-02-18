"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type Lang = "en" | "ru";

interface LocaleCtx {
  lang: Lang;
  toggle: () => void;
  t: <T>(obj: { en: T; ru: T }) => T;
}

const Ctx = createContext<LocaleCtx>({
  lang: "en",
  toggle: () => {},
  t: (o) => o.en,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const toggle = useCallback(() => {
    setLang((l) => (l === "en" ? "ru" : "en"));
  }, []);

  const t = useCallback(
    <T,>(obj: { en: T; ru: T }): T => obj[lang],
    [lang]
  );

  return <Ctx.Provider value={{ lang, toggle, t }}>{children}</Ctx.Provider>;
}

export function useLocale() {
  return useContext(Ctx);
}
