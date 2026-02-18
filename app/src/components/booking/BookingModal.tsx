"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Users, CheckCircle, CreditCard, ArrowLeft } from "lucide-react";
import { type Tour, type Agency } from "@/lib/data";
import { useLocale } from "@/lib/locale";

type Step = "details" | "form" | "payment" | "confirmation";

interface Props {
  tour: Tour & { agency: Agency };
  onClose: () => void;
}

export default function BookingModal({ tour, onClose }: Props) {
  const { t } = useLocale();
  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: tour.availableDates[0] || "",
    people: 1,
    comment: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const totalPrice = tour.price * form.people;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-bg-card p-6"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1 text-muted transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          {/* ── Step: Tour Details ── */}
          {step === "details" && (
            <div>
              <h2 className="text-xl font-bold text-white">{t(tour.title)}</h2>
              <p className="mt-1 text-sm text-accent">{tour.agency.name}</p>
              <p className="mt-3 text-sm text-muted">{t(tour.description)}</p>

              <div className="mt-4 space-y-2">
                <h4 className="text-sm font-semibold text-white">
                  {t({ en: "What's included", ru: "Что включено" })}
                </h4>
                <ul className="space-y-1">
                  {t(tour.included).map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted">
                      <CheckCircle className="h-3.5 w-3.5 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center gap-4 text-sm text-muted">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" /> {t(tour.duration)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" /> max {tour.maxGroupSize}
                </span>
              </div>

              <div className="mt-4 text-3xl font-bold text-white">
                ${tour.price}
                <span className="text-base font-normal text-muted">
                  /{t({ en: "person", ru: "чел" })}
                </span>
              </div>

              <button
                onClick={() => setStep("form")}
                className="mt-6 w-full rounded-xl bg-accent py-3 text-center font-semibold text-black transition hover:bg-accent-hover"
              >
                {t({ en: "Continue to Booking", ru: "Перейти к бронированию" })}
              </button>
            </div>
          )}

          {/* ── Step: Booking Form ── */}
          {step === "form" && (
            <div>
              <button
                onClick={() => setStep("details")}
                className="mb-4 flex items-center gap-1 text-sm text-muted hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                {t({ en: "Back", ru: "Назад" })}
              </button>

              <h2 className="text-xl font-bold text-white">
                {t({ en: "Booking Details", ru: "Данные бронирования" })}
              </h2>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="mb-1 block text-sm text-muted">
                    {t({ en: "Full Name", ru: "Полное имя" })} *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm text-muted">Email *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm text-muted">
                    {t({ en: "Phone", ru: "Телефон" })} *
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    placeholder="+1 234 567 890"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-sm text-muted">
                      {t({ en: "Date", ru: "Дата" })} *
                    </label>
                    <select
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    >
                      {tour.availableDates.map((d) => (
                        <option key={d} value={d} className="bg-bg-card">
                          {new Date(d).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm text-muted">
                      {t({ en: "People", ru: "Человек" })} *
                    </label>
                    <input
                      name="people"
                      type="number"
                      min={1}
                      max={tour.maxGroupSize}
                      value={form.people}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm text-muted">
                    {t({ en: "Comment (optional)", ru: "Комментарий (необязательно)" })}
                  </label>
                  <textarea
                    name="comment"
                    value={form.comment}
                    onChange={handleChange}
                    rows={3}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    placeholder={t({
                      en: "Any special requests...",
                      ru: "Особые пожелания...",
                    })}
                  />
                </div>
              </div>

              {/* Total */}
              <div className="mt-4 flex items-center justify-between rounded-lg bg-white/5 px-4 py-3">
                <span className="text-muted">{t({ en: "Total", ru: "Итого" })}</span>
                <span className="text-xl font-bold text-white">${totalPrice}</span>
              </div>

              <button
                onClick={() => setStep("payment")}
                disabled={!form.name || !form.email || !form.phone}
                className="mt-4 w-full rounded-xl bg-accent py-3 text-center font-semibold text-black transition hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t({ en: "Proceed to Payment", ru: "Перейти к оплате" })}
              </button>
            </div>
          )}

          {/* ── Step: Mock Payment ── */}
          {step === "payment" && (
            <div>
              <button
                onClick={() => setStep("form")}
                className="mb-4 flex items-center gap-1 text-sm text-muted hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                {t({ en: "Back", ru: "Назад" })}
              </button>

              <h2 className="text-xl font-bold text-white">
                {t({ en: "Payment", ru: "Оплата" })}
              </h2>

              <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-6 w-6 text-accent" />
                  <span className="text-white">
                    {t({ en: "Credit / Debit Card", ru: "Банковская карта" })}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <input
                    placeholder="4242 4242 4242 4242"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="MM/YY"
                      className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    />
                    <input
                      placeholder="CVC"
                      className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-accent"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg bg-white/5 px-4 py-3">
                <span className="text-muted">{t({ en: "Total", ru: "Итого" })}</span>
                <span className="text-xl font-bold text-white">${totalPrice}</span>
              </div>

              <button
                onClick={() => setStep("confirmation")}
                className="mt-4 w-full rounded-xl bg-accent py-3 text-center font-semibold text-black transition hover:bg-accent-hover"
              >
                {t({ en: `Pay $${totalPrice}`, ru: `Оплатить $${totalPrice}` })}
              </button>

              <p className="mt-2 text-center text-xs text-muted">
                {t({
                  en: "This is a demo. No real payment will be processed.",
                  ru: "Это демо. Реальная оплата не будет произведена.",
                })}
              </p>
            </div>
          )}

          {/* ── Step: Confirmation ── */}
          {step === "confirmation" && (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-white">
                {t({ en: "Booking Confirmed!", ru: "Бронирование подтверждено!" })}
              </h2>
              <p className="mt-2 text-muted">
                {t({
                  en: `Your ${t(tour.title)} tour has been booked for ${form.date}`,
                  ru: `Ваш тур "${t(tour.title)}" забронирован на ${form.date}`,
                })}
              </p>

              <div className="mt-6 rounded-lg bg-white/5 p-4 text-left text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted">{t({ en: "Tour", ru: "Тур" })}</span>
                    <span className="text-white">{t(tour.title)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">{t({ en: "Agency", ru: "Агентство" })}</span>
                    <span className="text-white">{tour.agency.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">{t({ en: "Date", ru: "Дата" })}</span>
                    <span className="text-white">{form.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">{t({ en: "People", ru: "Человек" })}</span>
                    <span className="text-white">{form.people}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2">
                    <span className="font-semibold text-white">{t({ en: "Total", ru: "Итого" })}</span>
                    <span className="font-bold text-accent">${totalPrice}</span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-muted">
                {t({
                  en: "A confirmation email has been sent to ",
                  ru: "Письмо с подтверждением отправлено на ",
                })}
                <span className="text-white">{form.email}</span>
              </p>

              <button
                onClick={onClose}
                className="mt-6 w-full rounded-xl bg-accent py-3 font-semibold text-black transition hover:bg-accent-hover"
              >
                {t({ en: "Done", ru: "Готово" })}
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
