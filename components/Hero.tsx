"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin, Star } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { business, site, waLink, whatsappDefaultMessage } from "@/lib/site";

const heroHighlights = business.differentials;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, reduced ? 1.02 : 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduced ? 1 : 0.25]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy pb-10 pt-32 sm:pb-14 sm:pt-40"
    >
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
        <Image
          src="/images/hero.webp"
          alt="Residência de alto padrão com fachada em vidro ao anoitecer"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/55 to-navy" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-navy to-transparent" />

      <div className="shell relative">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="max-w-[880px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <span className="eyebrow text-cyan">
              <span className="h-[5px] w-[5px] rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(56,189,248,0.65)]" />
              Vidros &amp; Esquadrias de Alto Padrão
            </span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span className="hidden items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/50 sm:flex">
              <MapPin className="h-3 w-3" strokeWidth={1.8} />
              {site.regionShort}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="display mt-8 text-[clamp(2.5rem,7.2vw,5.5rem)] leading-[0.96] text-white"
          >
            <span className="block text-sheen">Transparência,</span>
            <span className="block text-sheen">Precisão e</span>
            <span className="block">
              <span className="bg-gradient-to-r from-cyan via-[#7dd3fc] to-white bg-clip-text text-transparent">
                Sofisticação
              </span>{" "}
              <span className="text-sheen">em</span>
            </span>
            <span className="block text-sheen">Cada Detalhe.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease }}
            className="mt-7 max-w-[560px] text-[15px] leading-relaxed text-white/65 sm:text-[16.5px]"
          >
            Vidro e alumínio desenhados sob medida para residências e obras
            corporativas. Do fechamento de sacada ao espelho sob medida, cada
            peça é executada com precisão milimétrica.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34, ease }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={waLink(whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-cyan px-7 py-4 text-[13.5px] font-semibold tracking-wide text-navy shadow-[0_16px_50px_-14px_rgba(56,189,248,0.9)] transition-all duration-300 hover:bg-white hover:shadow-[0_20px_60px_-14px_rgba(56,189,248,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Falar com Especialista no WhatsApp
            </a>

            <a
              href="#solucoes"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-[13.5px] font-medium text-white/85 transition-all duration-300 hover:border-white/45 hover:bg-white/5 hover:text-white"
            >
              Explorar Soluções
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.44 }}
            className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[11px] text-white/60 backdrop-blur-sm transition-colors hover:border-white/25 hover:text-white/85"
          >
            <span className="flex items-center gap-0.5 text-[#ffc247]">
              {[0, 1, 2, 3, 4].map((index) => (
                <Star key={index} className="h-3 w-3" fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className="font-medium text-white">
              {business.rating.value.toFixed(1)}
            </span>
            <span className="text-white/35">·</span>
            <span>{business.rating.count} avaliações no Google</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-14 flex flex-col gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {heroHighlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.18em] text-white/55"
              >
                <span className="h-[3px] w-[3px] rounded-full bg-cyan/80" />
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#antes-depois"
            aria-label="Descer para o conteúdo"
            className="hidden items-center gap-3 text-[10.5px] uppercase tracking-[0.24em] text-white/40 transition-colors hover:text-white/80 sm:flex"
          >
            Descubra
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
