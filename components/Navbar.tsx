"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLockup } from "./GlassMark";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { site, waLink, whatsappDefaultMessage } from "@/lib/site";

const links = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#para-arquitetos", label: "Para Arquitetos" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-navy/95 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 sm:h-[84px]">
          <a href="#top" aria-label="AM BOX — início" className="shrink-0">
            <BrandLockup />
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline text-[12.5px] font-medium uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da AM BOX"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/65 transition-all hover:border-cyan/50 hover:text-cyan sm:flex"
            >
              <InstagramIcon className="h-[17px] w-[17px]" strokeWidth={1.6} />
            </a>

            <a
              href={waLink(whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 rounded-xl border border-white/20 px-5 py-4 text-[11.5px] font-medium uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-cyan/60 hover:bg-cyan hover:text-navy sm:inline-flex"
            >
              Solicitar Orçamento
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: progress }}
          className="h-[2px] origin-left bg-gradient-to-r from-royal via-cyan to-cyan/0"
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden"
          >
            <div className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-obsidian/95 p-6 backdrop-blur-xl">
              <nav className="flex flex-col gap-1" aria-label="Menu mobile">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-4 text-[15px] text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl px-3 py-4 text-[15px] text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4" /> {site.instagramHandle}
                </a>
              </nav>

              <a
                href={waLink(whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-cyan px-5 py-4 text-[13px] font-semibold text-navy"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
