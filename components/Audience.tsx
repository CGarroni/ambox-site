import { ArrowUpRight, Building2, Compass, Home } from "lucide-react";
import { Reveal } from "./Reveal";

const audiences = [
  {
    icon: Compass,
    title: "Arquitetos & Especificadores",
    text: "Detalhamento técnico, compatibilização com o projeto e peças executadas exatamente como especificado.",
    href: "#para-arquitetos",
    cta: "Ver atendimento dedicado",
  },
  {
    icon: Home,
    title: "Residencial Alto Padrão",
    text: "Sacadas, boxes, espelhos e tampos que valorizam o imóvel com transparência e acabamento impecável.",
    href: "#portfolio",
    cta: "Ver obras realizadas",
  },
  {
    icon: Building2,
    title: "Projetos Corporativos",
    text: "Divisórias, fachadas e esquadrias para escritórios e lojas, com prazos alinhados à operação.",
    href: "#contato",
    cta: "Falar sobre o projeto",
  },
];

export function Audience() {
  return (
    <section className="relative overflow-hidden bg-navy pb-24 pt-20 sm:pb-28 sm:pt-24">
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-royal/10 blur-[130px]" />
      <div className="shell relative">
        <Reveal className="max-w-[720px]">
          <span className="eyebrow text-cyan">Para quem faz acontecer</span>
          <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)] leading-[1.06] text-white">
            Um mesmo padrão de precisão para quem projeta, constrói e vive.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {audiences.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <a
                  href={item.href}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan/30 hover:bg-white/[0.055]"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent text-cyan">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
                    </span>
                    <h3 className="display mt-7 text-[19px] leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">
                      {item.text}
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-white/45 transition-colors group-hover:text-cyan">
                    {item.cta}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
