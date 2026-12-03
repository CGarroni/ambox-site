import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  Droplets,
  Frame,
  Layers,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Square,
  Umbrella,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { services, serviceMessage, waLink } from "@/lib/site";

const icons = {
  sacada: Maximize2,
  esquadria: Frame,
  box: Droplets,
  vidro: ShieldCheck,
  espelho: Sparkles,
  tampo: Square,
  divisoria: Layers,
  sala: Building2,
  cobertura: Umbrella,
} as const;

export function Services() {
  return (
    <section id="solucoes" className="relative overflow-hidden bg-paper py-24 text-navy sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy/12 to-transparent" />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[620px]">
            <span className="eyebrow text-royal">
              <span className="h-[5px] w-[5px] rounded-full bg-royal" />
              Soluções
            </span>
            <h2 className="display mt-5 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.03]">
              Nove soluções em vidro.
              <br />
              <span className="text-navy/45">Uma única obsessão: precisão.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="max-w-[330px]">
            <p className="text-[14px] leading-relaxed text-navy/60">
              Cada item é medido no local, produzido sob medida e instalado por
              quem entende de vidro. Toque em um serviço para pedir o orçamento
              direto no WhatsApp.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            const isFeatured = Boolean(service.featured);

            return (
              <Reveal
                key={service.id}
                delay={index * 0.04}
                className={isFeatured ? "sm:col-span-2" : ""}
              >
                <a
                  href={waLink(serviceMessage(service.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-500 ${
                    isFeatured
                      ? "border border-navy/15 bg-navy text-white hover:shadow-[0_28px_70px_-30px_rgba(6,13,26,0.65)]"
                      : "border border-navy/10 bg-white hover:-translate-y-1 hover:border-royal/25 hover:shadow-[0_24px_60px_-30px_rgba(6,13,26,0.35)]"
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      isFeatured ? "aspect-[16/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      quality={70}
                      sizes={
                        isFeatured
                          ? "(max-width: 640px) 100vw, 1200px"
                          : "(max-width: 640px) 100vw, 50vw"
                      }
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-navy/5" />

                    <span
                      className={`absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-navy/35 text-white backdrop-blur-[2px] ${
                        isFeatured ? "text-cyan" : ""
                      }`}
                    >
                      <Icon className="h-[19px] w-[19px]" strokeWidth={1.6} />
                    </span>
                    <span className="display absolute right-5 top-5 text-[12px] tracking-[0.2em] text-white/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                    <div>
                      <h3
                        className={`display ${
                          isFeatured
                            ? "text-[clamp(1.35rem,2.4vw,1.85rem)] leading-tight"
                            : "text-[18px] leading-snug"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`mt-2.5 max-w-[560px] text-[13px] leading-relaxed ${
                          isFeatured ? "text-white/60" : "text-navy/55"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    <span
                      className={`mt-6 inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.18em] transition-colors ${
                        isFeatured
                          ? "text-cyan"
                          : "text-royal/80 group-hover:text-royal"
                      }`}
                    >
                      Cotar este item via WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
