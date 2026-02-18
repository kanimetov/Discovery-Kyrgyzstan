"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, CheckCircle } from "lucide-react";
import { type Agency } from "@/lib/data";
import { useLocale } from "@/lib/locale";

interface Props {
  agency: Agency;
  onClose: () => void;
}

export default function ConsultModal({ agency, onClose }: Props) {
  const { t } = useLocale();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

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
          className="relative w-full max-w-md rounded-2xl border border-white/10 bg-bg-card p-6"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1 text-muted hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          {!sent ? (
            <>
              <h2 className="text-xl font-bold text-white">
                {t({ en: "Get Consultation", ru: "Получить консультацию" })}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {t({ en: "From", ru: "От" })} {agency.name}
              </p>

              <div className="mt-4 space-y-3">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t({ en: "Your name", ru: "Ваше имя" })}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none focus:border-accent"
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none focus:border-accent"
                />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder={t({
                    en: "Your question...",
                    ru: "Ваш вопрос...",
                  })}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none focus:border-accent"
                />
              </div>

              <button
                onClick={() => setSent(true)}
                disabled={!form.name || !form.email || !form.message}
                className="mt-4 w-full rounded-xl bg-accent py-3 font-semibold text-black transition hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t({ en: "Send Message", ru: "Отправить" })}
              </button>

              <div className="mt-3 text-center">
                <a
                  href={`https://wa.me/${agency.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-green-400 hover:text-green-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t({ en: "Or chat on WhatsApp", ru: "Или напишите в WhatsApp" })}
                </a>
              </div>
            </>
          ) : (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-white">
                {t({ en: "Message Sent!", ru: "Сообщение отправлено!" })}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {t({
                  en: `${agency.name} will contact you shortly`,
                  ru: `${agency.name} скоро свяжется с вами`,
                })}
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-xl bg-accent px-8 py-3 font-semibold text-black transition hover:bg-accent-hover"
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
