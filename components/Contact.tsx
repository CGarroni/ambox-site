"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { business, services, site, waLink } from "@/lib/site";

const profiles = [
  { label: "Sou Arquiteto", text: "arquiteto(a)" },
  { label: "Sou Cliente Final", text: "cliente final" },
  { label: "Sou Empresa", text: "empresa" },
] as const;

export function Contact() {
  const [profileIndex, setProfileIndex] = useState(0);
  const [service, setService] = useState(services[0].title);

  const profile = profiles[profileIndex];
  const message = `Olá! Vim pelo site da AM BOX. Sou ${profile.text} e gostaria de um orçamento de ${service}. Podemos conversar?`;

  return (
    <section id="contato" className="relative overflow-hidden bg-paper py-24 text-navy sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy/12 to-transparent" />

      <div className="shell relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <span className="eyebrow text-royal">
            <span className="h-[5px] w-[5px] rounded-full bg-royal" />
            Contato
          </span>
          <h2 className="display mt-5 text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.04]">
            Atendimento direto &amp; orçamento sem compromisso.
          </h2>
          <p className="mt-6 max-w-[440px] text-[14.5px] leading-relaxed text-navy/60">
            Conte o que você precisa e receba o retorno de quem executa a obra.
            Atendemos Canoas, Porto Alegre e Grande Porto Alegre.
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {business.differentials.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.14em] text-navy/45"
              >
                <span className="h-[3px] w-[3px] rounded-full bg-royal/70" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-3">
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4 transition-all hover:border-royal/25 hover:shadow-[0_18px_45px_-30px_rgba(6,13,26,0.5)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/8 text-royal">
                <Phone className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
              <span className="flex-1">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-navy/40">
                  WhatsApp
                </span>
                <span className="mt-1 block text-[14.5px] font-medium text-navy">
                  {site.whatsappDisplay}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-navy/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal" />
            </a>

            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4 transition-all hover:border-royal/25 hover:shadow-[0_18px_45px_-30px_rgba(6,13,26,0.5)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/8 text-royal">
                <InstagramIcon className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
              <span className="flex-1">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-navy/40">
                  Instagram
                </span>
                <span className="mt-1 block text-[14.5px] font-medium text-navy">
                  {site.instagramHandle}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-navy/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal" />
            </a>

            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4 transition-all hover:border-royal/25 hover:shadow-[0_18px_45px_-30px_rgba(6,13,26,0.5)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/8 text-royal">
                <MapPin className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
              <span className="flex-1">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-navy/40">
                  Showroom
                </span>
                <span className="mt-1 block text-[13.5px] font-medium text-navy">
                  {business.addressFull}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-navy/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal" />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/8 text-royal">
                <Clock className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
              <span className="flex-1">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-navy/40">
                  Horário
                </span>
                <span className="mt-1 block text-[13.5px] font-medium text-navy">
                  {business.hoursShort}
                </span>
              </span>
            </div>

            <a
              href={`mailto:${business.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4 transition-all hover:border-royal/25 hover:shadow-[0_18px_45px_-30px_rgba(6,13,26,0.5)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/8 text-royal">
                <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
              <span className="flex-1">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-navy/40">
                  E-mail
                </span>
                <span className="mt-1 block text-[14.5px] font-medium text-navy">
                  {business.email}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-navy/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal" />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/8 text-royal">
                <MapPin className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
              <span className="flex-1">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-navy/40">
                  Região atendida
                </span>
                <span className="mt-1 block text-[13.5px] font-medium text-navy">
                  {site.region}
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy p-7 text-white shadow-[0_40px_90px_-50px_rgba(6,13,26,0.8)] sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan/15 blur-[90px]" />

            <div className="relative">
              <span className="eyebrow text-cyan">Monte seu orçamento</span>
              <h3 className="display mt-4 text-[24px] leading-tight sm:text-[27px]">
                Dois cliques e a conversa começa preenchida.
              </h3>

              <div className="mt-8">
                <span className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-white/45">
                  <User className="h-3.5 w-3.5" /> Perfil
                </span>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {profiles.map((item, index) => {
                    const active = index === profileIndex;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setProfileIndex(index)}
                        aria-pressed={active}
                        className={`rounded-xl border px-3 py-3 text-[12px] transition-all duration-300 ${
                          active
                            ? "border-cyan bg-cyan/15 text-white"
                            : "border-white/12 text-white/55 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="service-select"
                  className="text-[10.5px] uppercase tracking-[0.2em] text-white/45"
                >
                  Serviço desejado
                </label>
                <div className="relative mt-3">
                  <select
                    id="service-select"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-white/12 bg-white/5 px-4 py-3.5 pr-11 text-[13.5px] text-white outline-none transition-colors focus:border-cyan focus:ring-2 focus:ring-cyan/30"
                  >
                    {services.map((item) => (
                      <option key={item.id} value={item.title} className="bg-navy text-white">
                        {item.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Sua mensagem
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/65">
                  {message}
                </p>
              </div>

              <a
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2.5 rounded-xl bg-cyan px-6 py-4 text-[13px] font-semibold text-navy transition-all hover:bg-white"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Enviar pelo WhatsApp
              </a>

              <p className="mt-4 text-center text-[10.5px] text-white/35">
                Resposta direta no WhatsApp · {site.whatsappDisplay}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
