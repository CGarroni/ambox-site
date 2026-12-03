"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Carousel } from "./Carousel";
import { InstagramIcon } from "./BrandIcons";
import { portfolio, portfolioCategories, site } from "@/lib/site";
import { Reveal } from "./Reveal";

type Filter = (typeof portfolioCategories)[number];

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const items =
    filter === "Todos"
      ? portfolio
      : portfolio.filter((item) => item.categories.includes(filter));

  return (
    <section id="portfolio" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      <div className="shell relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[620px]">
            <span className="eyebrow text-cyan">
              <span className="h-[5px] w-[5px] rounded-full bg-cyan" />
              Portfólio
            </span>
            <h2 className="display mt-5 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] text-white">
              Obras reais, executadas com{" "}
              <span className="bg-gradient-to-r from-cyan to-white bg-clip-text text-transparent">
                precisão
              </span>
              .
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-wrap gap-2">
              {portfolioCategories.map((category) => {
                const active = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={active}
                    className={`rounded-lg border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 ${
                      active
                        ? "border-cyan bg-cyan text-navy"
                        : "border-white/15 text-white/55 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <Carousel
            tone="dark"
            ariaLabel="Portfólio de obras"
            itemClassName="w-[86%] md:w-[47%]"
            items={items.map((item) => (
              <figure
                key={item.id}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-obsidian"
              >
                <Image
                  src={item.src}
                  alt={`${item.title} — ${item.caption}`}
                  fill
                  sizes="(max-width: 768px) 86vw, 47vw"
                  className={`object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.045] ${
                    item.focus ?? ""
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-90" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-[13.5px] font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                      {item.caption}
                    </p>
                  </div>
                  <span className="mb-0.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[9.5px] uppercase tracking-[0.14em] text-white/60">
                    {item.categories[0]}
                  </span>
                </figcaption>
              </figure>
            ))}
          />
        </motion.div>

        <Reveal delay={0.1} className="mt-10">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-royal/20 via-obsidian to-obsidian p-7 transition-colors hover:border-cyan/30 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
                <InstagramIcon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[14px] font-medium text-white">
                  Acompanhe as obras no Instagram
                </p>
                <p className="mt-1 text-[12px] text-white/50">
                  Bastidores, antes e depois e novidades · {site.instagramHandle}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-white transition-all group-hover:border-cyan group-hover:bg-cyan group-hover:text-navy">
              Seguir no Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
