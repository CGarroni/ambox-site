import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { BrandLockup } from "./GlassMark";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import {
  business,
  serviceMessage,
  services,
  site,
  waLink,
  whatsappDefaultMessage,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-royal/15 blur-[130px]" />

      <div className="shell relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr]">
          <div>
            <BrandLockup />
            <p className="mt-6 max-w-[300px] text-[13px] leading-relaxed text-white/45">
              Vidros e esquadrias de alto padrão, executados sob medida com
              precisão milimétrica e acabamento premium.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-[10.5px] uppercase tracking-[0.14em] text-white/55">
              <MapPin className="h-3 w-3 text-cyan" strokeWidth={1.8} />
              {site.regionShort}
            </span>
            <p className="mt-3 text-[11.5px] leading-relaxed text-white/35">
              {business.hours}
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">
              Navegação
            </p>
            <ul className="mt-5 space-y-3">
              {[
                { href: "#solucoes", label: "Soluções" },
                { href: "#para-arquitetos", label: "Para Arquitetos" },
                { href: "#portfolio", label: "Portfólio" },
                { href: "#contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-white/55 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">
              Soluções
            </p>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href={waLink(serviceMessage(service.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-white/55 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">
              Contato
            </p>
            <div className="mt-5 space-y-3">
              <a
                href={waLink(whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 text-[13px] text-white/60 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-cyan" />
                {site.whatsappDisplay}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 text-[13px] text-white/60 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 text-cyan" strokeWidth={1.7} />
                {site.instagramHandle}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="group flex items-center gap-2.5 text-[13px] text-white/60 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-cyan" strokeWidth={1.7} />
                {business.email}
              </a>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2.5 text-[13px] text-white/60 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" strokeWidth={1.7} />
                <span>
                  {business.addressShort}
                  <br />
                  CEP {business.postalCode}
                </span>
              </a>
              <p className="flex items-start gap-2.5 text-[13px] text-white/60">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan" strokeWidth={1.7} />
                <span>
                  Seg a sex · 08h–12h e 13h–18h
                  <br />
                  Fim de semana fechado
                </span>
              </p>
            </div>

            <a
              href="#contato"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-[10.5px] uppercase tracking-[0.16em] text-white/70 transition-all hover:border-cyan/50 hover:text-cyan"
            >
              Solicitar orçamento
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="seam mt-14" />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] text-white/35 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} AM BOX · Vidros e Esquadrias de Alto Padrão
            <span className="inline-block whitespace-nowrap">
              <span className="mx-2 text-white/20">·</span>
              <a
                href="https://fgdigitalbrasil.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/30 transition-colors hover:text-white/60"
              >
                por FG Digital
              </a>
            </span>
          </p>
          <p className="uppercase tracking-[0.16em]">
            {business.streetAddress} · {business.neighborhood} · {business.city} · {business.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
