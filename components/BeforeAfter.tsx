"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { Reveal } from "./Reveal";

export function BeforeAfter() {
  const [position, setPosition] = useState(52);

  return (
    <section
      id="antes-depois"
      aria-labelledby="antes-depois-titulo"
      className="relative overflow-hidden bg-obsidian py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-[380px] w-[380px] rounded-full bg-royal/12 blur-[130px]" />

      <div className="shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[640px]">
            <span className="eyebrow text-cyan">
              <span className="h-[5px] w-[5px] rounded-full bg-cyan" />
              Antes / Depois
            </span>
            <h2
              id="antes-depois-titulo"
              className="display mt-5 text-[clamp(1.8rem,3.6vw,2.9rem)] leading-[1.06] text-white"
            >
              A mesma sacada,{" "}
              <span className="text-white/45">outro ambiente.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-white/40">
              <MoveHorizontal className="h-4 w-4 text-cyan/70" strokeWidth={1.6} />
              Arraste para comparar
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-10">
          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-navy select-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-cyan">
            <div className="relative aspect-[4/3] sm:aspect-[16/9]">
              <Image
                src="/images/obra-sacada.webp"
                alt="Sacada depois do fechamento com portas de correr de vidro do piso ao teto"
                fill
                quality={72}
                sizes="(max-width: 1240px) 100vw, 1200px"
                className="object-cover"
                priority={false}
              />

              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src="/images/sacada-antes.webp"
                  alt="Sacada antes do fechamento, aberta e sem proteção"
                  fill
                  quality={72}
                  sizes="(max-width: 1240px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>

              <div
                className="pointer-events-none absolute inset-y-0 z-10"
                style={{ left: `${position}%` }}
                aria-hidden="true"
              >
                <span className="absolute inset-y-0 -left-px w-[2px] bg-white/85 shadow-[0_0_24px_rgba(0,0,0,0.45)]" />
                <span className="absolute left-0 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/45 bg-white/15 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                  <MoveHorizontal className="h-5 w-5" strokeWidth={1.7} />
                </span>
              </div>

              <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-lg border border-white/25 bg-navy/70 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Antes
              </span>
              <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-lg border border-white/25 bg-navy/70 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Depois
              </span>

              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={position}
                onChange={(event) => setPosition(Number(event.target.value))}
                aria-label="Arraste para comparar a sacada antes e depois do fechamento"
                aria-valuetext={`${position}% do antes visível`}
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0 focus-visible:outline-none"
              />
            </div>
          </div>

          <p className="mt-6 max-w-[860px] text-[12.5px] leading-relaxed text-white/45">
            Sacada em Canoas — fechamento com portas de correr de vidro do piso
            ao teto. O lado “antes” é a foto real da obra; o lado “depois” é uma
            foto ilustrativa e será trocado pela foto real do fechamento assim
            que a Luana enviar o original em alta resolução.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
