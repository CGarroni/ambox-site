import { business, services, site } from "./site";

/** Cidades atendidas na Grande Porto Alegre. */
export const servedCities = [
  "Canoas",
  "Porto Alegre",
  "Gravataí",
  "Viamão",
  "Alvorada",
  "Cachoeirinha",
  "Sapucaia do Sul",
  "Esteio",
  "Nova Santa Rita",
  "Guaíba",
  "Eldorado do Sul",
  "São Leopoldo",
  "Novo Hamburgo",
  "Portão",
  "Triunfo",
  "Charqueadas",
] as const;

/** Coordenadas de Canoas/RS — usadas como centro da área de atendimento. */
export const geo = { latitude: -29.9167, longitude: -51.1833 } as const;

export function localBusinessJsonLd(siteUrl: string, description: string) {
  const businessId = `${siteUrl}/#business`;
  const websiteId = `${siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": businessId,
        name: site.name,
        alternateName: "AM BOX Vidros e Esquadrias",
        description,
        url: siteUrl,
        telephone: `+${site.whatsappNumber}`,
        email: business.email,
        image: `${siteUrl}/images/hero.webp`,
        logo: `${siteUrl}/icon.svg`,
        priceRange: "$$",
        currenciesAccepted: "BRL",
        paymentAccepted: "Dinheiro, Pix, Cartão de crédito, Cartão de débito",
        knowsLanguage: "pt-BR",
        address: {
          "@type": "PostalAddress",
          streetAddress: business.streetAddress,
          addressLocality: business.city,
          addressRegion: business.state,
          postalCode: business.postalCode,
          addressCountry: business.country,
        },
        hasMap: business.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "12:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "13:00",
            closes: "18:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: business.rating.value,
          reviewCount: business.rating.count,
          bestRating: 5,
          worstRating: 1,
        },
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title },
        })),
        geo: {
          "@type": "GeoCoordinates",
          latitude: geo.latitude,
          longitude: geo.longitude,
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Grande Porto Alegre" },
          { "@type": "City", name: "Canoas" },
          { "@type": "City", name: "Porto Alegre" },
          ...servedCities
            .filter((city) => city !== "Canoas" && city !== "Porto Alegre")
            .map((city) => ({ "@type": "City", name: city })),
        ],
        sameAs: [site.instagramUrl],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Vidros e esquadrias sob medida",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              serviceType: service.title,
              provider: { "@id": businessId },
              areaServed: [
                { "@type": "City", name: "Canoas" },
                { "@type": "City", name: "Porto Alegre" },
                { "@type": "AdministrativeArea", name: "Grande Porto Alegre" },
              ],
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: site.name,
        inLanguage: "pt-BR",
        publisher: { "@id": businessId },
      },
    ],
  };
}
