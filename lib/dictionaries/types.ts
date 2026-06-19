export interface Dictionary {
  nav: {
    program: string;
    phases: string;
    support: string;
    contact: string;
    cta: string;
  };
  hero: {
    label: string;
    title: string;
    subtitle: string;
    cta: string;
    ctaSecondary: string;
  };
  trust: {
    label: string;
    title: string;
    subtitle: string;
    stats: { value: string; label: string }[];
  };
  phases: {
    label: string;
    title: string;
    subtitle: string;
    items: {
      number: string;
      title: string;
      tagline: string;
      services: string[];
    }[];
  };
  pillars: {
    label: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
  };
  cta: {
    label: string;
    title: string;
    subtitle: string;
    button: string;
    secondary: string;
    email: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
  };
  footer: {
    description: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
    contact: string;
    rights: string;
  };
  langSwitch: string;
}
