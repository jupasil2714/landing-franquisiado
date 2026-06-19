import { Dictionary } from "./types";

const es: Dictionary = {
  nav: {
    program: "El programa",
    phases: "Cómo te acompañamos",
    support: "Apoyo",
    contact: "Contacto",
    cta: "Quiero mi tienda",
  },
  hero: {
    label: "Servicio al franquiciado",
    title: "Nunca recorres el camino solo.",
    subtitle:
      "Te acompañamos en cada paso: desde la apertura de tu tienda hasta el día a día y su crecimiento. Tecnología, formación y un equipo humano siempre a tu lado.",
    cta: "Quiero saber más",
    ctaSecondary: "Cómo empezar",
  },
  trust: {
    label: "Por qué confiar en nosotros",
    title: "Llevamos años recorriendo el camino que tú quieres iniciar hoy.",
    subtitle:
      "No te damos una marca y te dejamos solo. Te damos un sistema completo de acompañamiento pensado para que tu tienda prospere.",
    stats: [
      { value: "8 de 10", label: "tenderos ven su futuro creciendo con nosotros" },
      { value: "+10%", label: "de crecimiento mensual promedio en ventas" },
      { value: "0%", label: "de impagos en los créditos que hemos desplegado" },
      { value: "24/7", label: "tu copiloto siempre disponible" },
    ],
  },
  phases: {
    label: "Cómo te acompañamos",
    title: "Un servicio integral, paso a paso.",
    subtitle:
      "Cuatro etapas pensadas para que nunca te falte apoyo: antes de abrir, en la apertura, en la operación diaria y en el crecimiento.",
    items: [
      {
        number: "01",
        title: "Preparación y diagnóstico",
        tagline: "Entendemos tu tienda antes de empezar.",
        services: [
          "Asesoría personalizada de un especialista",
          "Análisis y plan de negocio a tu medida",
          "Definición de metas y zona de oportunidad",
          "Formación inicial para ti y tu equipo",
        ],
      },
      {
        number: "02",
        title: "Puesta en marcha",
        tagline: "Activamos todo para que operes desde el primer día.",
        services: [
          "Tienda lista para operar",
          "Instalación de herramientas y conexión de datos",
          "Acompañamiento cercano las primeras semanas",
          "Equipos especializados a tu lado",
        ],
      },
      {
        number: "03",
        title: "Gestión diaria",
        tagline: "Tu copiloto en el día a día del negocio.",
        services: [
          "Asistente inteligente para compras e inventario",
          "Control de caja y flujo en un solo lugar",
          "Formación continua en operación y gestión",
          "Soporte permanente cuando lo necesites",
        ],
      },
      {
        number: "04",
        title: "Crecimiento y crédito",
        tagline: "Cuando te conocemos, te llevamos más lejos.",
        services: [
          "Acceso a crédito justo y rápido",
          "Optimización de márgenes y ratios",
          "Asesoría en gestión económica",
          "Expansión y apertura de nuevas tiendas",
        ],
      },
    ],
  },
  pillars: {
    label: "Tres pilares de apoyo",
    title: "Todo lo que necesitas, en un solo lugar.",
    subtitle:
      "Formación, herramientas y un equipo humano. Tres pilares que te respaldan en cada momento.",
    items: [
      {
        title: "Formación",
        description:
          "Accede a todo nuestro conocimiento: teoría y práctica en tienda combinadas para que aprendas lo que de verdad funciona.",
      },
      {
        title: "Herramientas",
        description:
          "App, panel de control, alertas y datos en tiempo real. Tecnología potente y fácil de usar para tomar mejores decisiones.",
      },
      {
        title: "Equipo",
        description:
          "Un equipo de profesionales y una comunidad de tenderos como tú, listos para apoyarte de forma constante.",
      },
    ],
  },
  cta: {
    label: "Da el primer paso",
    title: "Tu tienda merece crecer. Nosotros te ayudamos.",
    subtitle:
      "Cuéntanos sobre tu negocio y te mostramos cómo el acompañamiento puede llevar tu tienda al siguiente nivel.",
    button: "Quiero saber más",
    secondary: "Escríbenos",
    email: "juan@kreko.io",
  },
  contactPage: {
    title: "Hablemos de tu tienda",
    subtitle:
      "Déjanos tus datos y un especialista se pondrá en contacto contigo para acompañarte en cada paso.",
  },
  footer: {
    description:
      "El sistema operativo y financiero que acompaña a tu tienda en cada paso: operación, datos y crédito.",
    columns: [
      {
        title: "Programa",
        links: [
          { label: "Cómo te acompañamos", href: "#phases" },
          { label: "Pilares de apoyo", href: "#pillars" },
          { label: "Cómo empezar", href: "#cta" },
        ],
      },
      {
        title: "Compañía",
        links: [
          { label: "Contacto", href: "/es/contacto" },
          { label: "kreko.io", href: "https://kreko.io" },
        ],
      },
    ],
    contact: "juan@kreko.io",
    rights: "Todos los derechos reservados.",
  },
  langSwitch: "EN",
};

export default es;
