"use client";

import { LocaleProvider } from "@/lib/locale";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </LocaleProvider>
  );
}
