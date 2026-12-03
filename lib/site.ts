export const site = {
  name: "AM BOX",
  tagline: "Vidros e Esquadrias de Alto Padrão",
  whatsappNumber: "5551993532669",
  whatsappDisplay: "(51) 99353-2669",
  instagramUrl: "https://www.instagram.com/ambox.vidros/",
  instagramHandle: "@ambox.vidros",
  region: "Canoas, Porto Alegre e Grande Porto Alegre - RS",
  regionShort: "Canoas · Porto Alegre · Grande Porto Alegre",
} as const;

/** Dados oficiais do Perfil da Empresa no Google. */
export const business = {
  email: "ambox.vidros@gmail.com",
  streetAddress: "R. Maricás, 163",
  neighborhood: "Fátima",
  city: "Canoas",
  state: "RS",
  postalCode: "92200-660",
  country: "BR",
  addressShort: "R. Maricás, 163 · Fátima, Canoas",
  addressFull: "R. Maricás, 163 — Fátima, Canoas/RS · CEP 92200-660",
  hours: "Seg a sex, 08h–12h e 13h–18h",
  hoursShort: "Seg–sex · 08–12h e 13–18h · fim de semana fechado",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=AM+Box+Vidros+R.+Maric%C3%A1s+163+F%C3%A1tima+Canoas+RS",
  rating: { value: 4.8, count: 4 },
  differentials: [
    "Medição sem custo",
    "Instalação em até 10 dias úteis",
    "12 meses de garantia",
  ],
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappDefaultMessage =
  "Olá! Vim pelo site da AM BOX e gostaria de solicitar um orçamento. Podemos conversar?";

export function serviceMessage(service: string) {
  return `Olá! Vim pelo site da AM BOX e gostaria de um orçamento de ${service}. Podemos conversar?`;
}

export type Service = {
  id: string;
  title: string;
  description: string;
  icon:
    | "sacada"
    | "esquadria"
    | "box"
    | "vidro"
    | "espelho"
    | "tampo"
    | "divisoria"
    | "sala"
    | "cobertura";
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: "sacadas",
    title: "Fechamento de Sacadas",
    description:
      "Envidraçamento com perfis discretos que amplia o uso da sacada, protege do vento e da chuva e mantém a vista livre.",
    icon: "sacada",
    image: "/images/obra-sacada.webp",
    imageAlt: "Sacada de apartamento envidraçada com vista aberta",
    featured: true,
  },
  {
    id: "esquadrias",
    title: "Esquadrias de Alumínio",
    description:
      "Linhas sob medida com ferragens e acabamentos premium, alinhadas ao desenho do projeto.",
    icon: "esquadria",
    image: "/images/obra-esquadria-porta.webp",
    imageAlt: "Porta de vidro dupla com puxadores inox instalada pela AM BOX",
  },
  {
    id: "box",
    title: "Box para Banheiro",
    description:
      "Vidro temperado, perfilaria fina e instalação precisa — do box de canto ao fechamento total.",
    icon: "box",
    image: "/images/obra-box-preto.webp",
    imageAlt: "Box de banheiro em vidro temperado com perfil preto",
  },
  {
    id: "vidros",
    title: "Vidros Temperados e Laminados",
    description:
      "Segurança e transparência para portas, divisórias, fachadas e guarda-corpos.",
    icon: "vidro",
    image: "/images/obra-sala-vidro.webp",
    imageAlt: "Sala de vidro corporativa com perfilaria preta",
  },
  {
    id: "espelhos",
    title: "Espelhos Sob Medida",
    description:
      "Cortes milimétricos, lapidação e instalação com acabamento impecável em cada ambiente.",
    icon: "espelho",
    image: "/images/ilustra-espelho.webp",
    imageAlt: "Espelho sob medida com moldura preta fina sobre bancada de banheiro",
  },
  {
    id: "tampos",
    title: "Tampos de mesa e prateleiras",
    description:
      "Tampos de mesa e prateleiras em vidro temperado, cortados sob medida para o seu móvel ou ambiente.",
    icon: "tampo",
    image: "/images/ilustra-tampo.webp",
    imageAlt: "Tampo de vidro sob medida sobre mesa de madeira",
  },
  {
    id: "divisorias",
    title: "Divisórias de vidro",
    description:
      "Divisórias de vidro temperado com estrutura de alumínio — vidro incolor ou fumê, para escritórios, lojas e ambientes corporativos.",
    icon: "divisoria",
    image: "/images/obra-divisoria-fume.webp",
    imageAlt: "Divisória de vidro fumê com perfilaria branca em sala comercial",
  },
  {
    id: "sala-vidro",
    title: "Sala de vidro",
    description:
      "Sala de vidro com estrutura de alumínio e vidro temperado — um ambiente novo dentro do seu espaço comercial ou residencial.",
    icon: "sala",
    image: "/images/obra-sala-vidro-2.webp",
    imageAlt: "Sala de vidro com estrutura de alumínio preta instalada em loja",
  },
  {
    id: "coberturas",
    title: "Coberturas e guarda-corpo",
    description:
      "Coberturas translúcidas e guarda-corpo em vidro para sacadas e áreas externas.",
    icon: "cobertura",
    image: "/images/hero.webp",
    imageAlt: "Fechamento de vidro do piso ao teto em área externa residencial",
  },
];

export type PortfolioCategory =
  | "Sacadas"
  | "Esquadrias"
  | "Banheiros & Boxes"
  | "Vidros & Divisórias"
  | "Comercial";

export type PortfolioItem = {
  id: string;
  src: string;
  title: string;
  caption: string;
  /** Primeira categoria = selo exibido sobre a foto. */
  categories: PortfolioCategory[];
  /** Classe de object-position para fotos panorâmicas dentro do card 4/5. */
  focus?: string;
};

export const portfolioCategories: Array<"Todos" | PortfolioCategory> = [
  "Todos",
  "Sacadas",
  "Esquadrias",
  "Banheiros & Boxes",
  "Vidros & Divisórias",
  "Comercial",
];

export const portfolio: PortfolioItem[] = [
  {
    id: "sacada",
    src: "/images/obra-sacada.webp",
    title: "Fechamento de sacada",
    caption: "Envidraçamento em apartamento",
    categories: ["Sacadas"],
    focus: "object-left",
  },
  {
    id: "porta",
    src: "/images/obra-esquadria-porta.webp",
    title: "Porta de vidro dupla",
    caption: "Puxadores inox e fechadura",
    categories: ["Esquadrias"],
  },
  {
    id: "janela",
    src: "/images/obra-janela-correr.webp",
    title: "Janela de correr 4 folhas",
    caption: "Esquadria branca sob medida",
    categories: ["Esquadrias"],
  },
  {
    id: "divisoria",
    src: "/images/obra-divisoria-fume.webp",
    title: "Divisória de vidro fumê",
    caption: "Perfilaria branca em sala comercial",
    categories: ["Vidros & Divisórias", "Comercial"],
  },
  {
    id: "sala-vidro",
    src: "/images/obra-sala-vidro.webp",
    title: "Sala de vidro corporativa",
    caption: "Gabinete envidraçado com perfil preto",
    categories: ["Vidros & Divisórias", "Comercial"],
  },
  {
    id: "box-preto",
    src: "/images/obra-box-preto.webp",
    title: "Box com perfil preto",
    caption: "Vidro temperado e perfilaria fina",
    categories: ["Banheiros & Boxes"],
  },
  {
    id: "porta-jateada",
    src: "/images/obra-porta-jateada.webp",
    title: "Porta de vidro jateado",
    caption: "Privacidade com luz natural",
    categories: ["Banheiros & Boxes"],
  },
  {
    id: "box-canto",
    src: "/images/obra-box-canto.webp",
    title: "Box de canto",
    caption: "Instalação com acabamento limpo",
    categories: ["Banheiros & Boxes"],
  },
  {
    id: "prateleiras",
    src: "/images/obra-prateleiras.webp",
    title: "Prateleiras de vidro",
    caption: "Sob medida para o móvel do cliente",
    categories: ["Vidros & Divisórias", "Comercial"],
    focus: "object-left",
  },
];
