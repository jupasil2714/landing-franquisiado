export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface PointItem {
  title: string;
  description: string;
}

/** Content blocks used to compose inner pages (data-driven). */
export type Block =
  | {
      type: "textImage";
      label?: string;
      title: string;
      body: string[];
      imageSide?: "left" | "right";
      photoLabel?: string;
      image?: string;
      imageAlt?: string;
      ratio?: string;
      cta?: { label: string; href: string };
    }
  | {
      type: "points";
      label?: string;
      title: string;
      intro?: string;
      points: PointItem[];
    }
  | { type: "stats"; title?: string; stats: StatItem[] }
  | {
      type: "cards";
      label?: string;
      title: string;
      cards: { title: string; tag?: string; href?: string; image?: string }[];
    }
  | { type: "faq"; label?: string; title: string; items: { q: string; a: string }[] }
  | { type: "richtext"; title?: string; body: string[] }
  | { type: "cta"; title: string; subtitle?: string; button: string };

export interface Page {
  hero: { label?: string; title: string; subtitle?: string };
  blocks: Block[];
}

export interface Dictionary {
  nav: {
    items: NavItem[];
    cta: string;
    ctaHref: string;
  };
  home: {
    hero: { label: string; title: string; subtitle: string; cta: string; ctaSecondary: string };
    stats: StatItem[];
    emprendedores: {
      label: string;
      title: string;
      body: string[];
      image?: string;
      cta: { label: string; href: string };
    };
    modelo: {
      label: string;
      title: string;
      intro: string;
      points: PointItem[];
      image?: string;
      cta: { label: string; href: string };
    };
    cifras: { title: string; body: string[] };
    noticias: {
      label: string;
      title: string;
      cards: { title: string; tag: string; href: string; image?: string }[];
      cta: { label: string; href: string };
    };
    webinars: { title: string; subtitle: string; cta: string };
    tiendas: { label: string; title: string; slides: { label: string; image?: string }[] };
    lider: { title: string; body: string[] };
  };
  cta: {
    label: string;
    title: string;
    subtitle: string;
    button: string;
    secondary: string;
    email: string;
  };
  pages: Record<string, Page>;
  readMore: string;
  contactPage: { title: string; subtitle: string };
  footer: {
    description: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
    legal: { label: string; href: string }[];
    contact: string;
    rights: string;
  };
  langSwitch: string;
}
