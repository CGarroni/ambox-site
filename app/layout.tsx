import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import { localBusinessJsonLd, geo } from "@/lib/structured-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const description =
  "Vidros e esquadrias de alto padrão em Canoas, Porto Alegre e Grande Porto Alegre. Fechamento de sacadas, esquadrias de alumínio, box, espelhos e vidros sob medida.";

const title =
  "AM BOX | Vidros e Esquadrias de Alto Padrão em Canoas e Porto Alegre";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | AM BOX",
  },
  description,
  applicationName: "AM BOX",
  category: "Vidraçaria e esquadrias",
  keywords: [
    "vidraçaria em Canoas",
    "vidraçaria em Porto Alegre",
    "vidros e esquadrias Grande Porto Alegre",
    "fechamento de sacada Canoas",
    "envidraçamento de sacada Porto Alegre",
    "box para banheiro sob medida",
    "esquadrias de alumínio sob medida",
    "espelhos sob medida Canoas",
    "vidro temperado Porto Alegre",
    "tampo de vidro sob medida",
    "prateleiras de vidro sob medida",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "AM BOX",
    title,
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  other: {
    "geo.region": "BR-RS",
    "geo.placename": "Canoas, Porto Alegre, Grande Porto Alegre",
    "geo.position": `${geo.latitude};${geo.longitude}`,
    ICBM: `${geo.latitude}, ${geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = JSON.stringify(localBusinessJsonLd(siteUrl, description)).replace(
    /</g,
    "\\u003c",
  );

  return (
    <html lang="pt-BR" className={`${inter.variable} ${syne.variable}`}>
      <body className="bg-navy text-[#e6edf7] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        {children}
      </body>
    </html>
  );
}
