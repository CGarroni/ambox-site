"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { site, waLink, whatsappDefaultMessage } from "@/lib/site";

export function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[72px] right-0 w-[288px] overflow-hidden rounded-2xl border border-white/12 bg-obsidian/95 p-5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            role="dialog"
            aria-label="Atendimento pelo WhatsApp"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-cyan/80">
                  Atendimento direto
                </p>
                <p className="mt-2 text-[14px] font-medium text-white">AM BOX</p>
                <p className="mt-1 text-[11.5px] text-white/45">{site.whatsappDisplay}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar atendimento"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-white/50 transition-colors hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <a
              href={waLink(whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-[12px] font-semibold text-[#062418] transition-colors hover:bg-[#38e079]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chamar no WhatsApp
            </a>

            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-white/12 px-4 py-3 text-[11.5px] text-white/65 transition-colors hover:text-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              {site.instagramHandle}
            </a>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-white/30">
              Canoas · Porto Alegre · Grande Porto Alegre
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Fechar atendimento" : "Abrir atendimento no WhatsApp"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#062418] shadow-[0_18px_40px_-12px_rgba(37,211,102,0.7)] transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
      >
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
        )}
        <WhatsAppIcon className="relative h-6 w-6" />
      </button>
    </div>
  );
}
