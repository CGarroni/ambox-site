import Image from "next/image";
import { ArrowUpRight, Check, MessageCircle, Ruler } from "lucide-react";
import { Reveal } from "./Reveal";
import { waLink } from "@/lib/site";

const deliverables = [
  "Detalhamento técnico e compatibilização com o projeto",
  "Medição no local e conferência de vãos",
  "Especificação de vidros, perfis e ferragens",
  "Prazos alinhados ao cronograma da obra",
];

export function Architects() {
  return (
    <section
      id="para-arquitetos"
      className="relative overflow-hidden bg-obsidian py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/3 h-[460px] w-[460px] rounded-full bg-cyan/8 blur-[150px]" />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal>
          <span className="eyebrow text-cyan">
            <span className="h-[5px] w-[5px] rounded-full bg-cyan" />
            Para Arquitetos &amp; Especificadores
          </span>
          <h2 className="display mt-5 text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.05] text-white">
            Especificação sem ruído entre o projeto e a obra.
          </h2>
          <p className="mt-6 max-w-[520px] text-[14.5px] leading-relaxed text-white/55">
            Trabalhamos lado a lado com escritórios de arquitetura e designers de
            interiores para que o vidro e o alumínio executados sejam exatamente
            o que foi desenhado — no desenho técnico e no acabamento final.
          </p>

          <ul className="mt-9 space-y-4">
            {deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[13.5px] text-white/70">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan/30 bg-cyan/10 text-cyan">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href={waLink(
                "Olá! Sou arquiteto(a) e gostaria de enviar um projeto para orçamento na AM BOX. Podemos conversar?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[12.5px] font-semibold tracking-wide text-navy transition-all hover:bg-cyan"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar projeto no WhatsApp
            </a>
            <a
              href="#portfolio"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-[12.5px] font-medium text-white/80 transition-all hover:border-white/40 hover:text-white"
            >
              Ver obras entregues
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/12">
            <Image
              src="/images/obra-esquadria-porta.webp"
              alt="Porta de vidro dupla executada pela AM BOX"
              width={900}
              height={1125}
              className="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-xl border border-white/15 bg-navy/70 px-4 py-3 backdrop-blur-md">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                <Ruler className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-medium text-white">Medição no local</p>
                <p className="text-[10.5px] tracking-wide text-white/50">
                  Precisão de projeto, executada
                </p>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden h-24 w-24 rounded-bl-[1.75rem] border-b border-l border-cyan/30 sm:block" />
        </Reveal>
      </div>
    </section>
  );
}
