import { Dictionary } from "./types";

const en: Dictionary = {
  nav: {
    cta: "Learn more",
    ctaHref: "/en/contacto",
    items: [
      {
        label: "The franchise",
        href: "/en/modelo",
        children: [
          { label: "The franchise model", href: "/en/modelo" },
          { label: "Franchise types", href: "/en/tipos" },
        ],
      },
      { label: "Open your store", href: "/en/como-abrir" },
      { label: "News", href: "/en/actualidad" },
      { label: "Contact", href: "/en/contacto" },
    ],
  },

  home: {
    hero: {
      label: "Franchise program",
      title: "Your store deserves to grow. We help you do it.",
      subtitle:
        "Join the network of stores that run on technology, data, and a proven model. We support you every step of the way: from opening to growth.",
      cta: "Learn more",
      ctaSecondary: "How to open your store",
    },
    stats: [
      { value: "#1", label: "smart neighborhood-store network in Colombia" },
      { value: "+10%", label: "average monthly sales growth" },
      { value: "24/7", label: "Operational support" },
    ],
    emprendedores: {
      label: "We're looking for entrepreneurs",
      title: "If you want your own store, this is your place.",
      body: [
        "You don't need prior experience or a lot of capital. You need the drive to grow and a partner who backs you.",
        "We provide the technology, training, and support so your store works from day one. You bring the dream; we bring the tools.",
      ],
      image: "/images/Prueba.png",
      cta: { label: "Discover the profile", href: "/en/como-abrir" },
    },
    modelo: {
      label: "The model",
      title: "A model built for you to do well.",
      intro: "We design every detail to reduce your risk and speed up your profitability.",
      points: [
        { title: "Accessible investment", description: "Start with less capital than you think." },
        { title: "Simplicity", description: "Clear operations and tools that do the heavy lifting." },
        { title: "Profitability", description: "Better margins with data that guides your decisions." },
        { title: "Support", description: "A team and a co-pilot with you at all times." },
      ],
      cta: { label: "See how", href: "/en/modelo" },
    },
    cifras: {
      title: "The network in numbers",
      body: [
        "Every transaction builds your store's financial identity. With that data we unlock financial products that can help you grow in the future.",
        "Active, profitable stores that let you become an entrepreneur and keep your business thriving over time.",
      ],
    },
    noticias: {
      label: "News",
      title: "Latest from the network",
      cards: [
        { title: "Store owners who transformed their business", tag: "Stories", href: "/en/actualidad", image: "/images/kreko-blog-historias.png" },
        { title: "How a strong model changed a neighborhood store", tag: "Model", href: "/en/actualidad", image: "/images/kreko-blog-modelo.png" },
        { title: "New tools to manage your inventory", tag: "Product", href: "/en/actualidad", image: "/images/kreko-blog-producto.png" },
        { title: "Webinar: keys to opening your first store", tag: "Events", href: "/en/actualidad", image: "/images/kreko-blog-eventos.png" },
      ],
      cta: { label: "See all news", href: "/en/actualidad" },
    },
    webinars: {
      title: "Webinars for future franchisees",
      subtitle: "Live sessions where we show you how to open and grow your store.",
      cta: "Discover them",
    },
    tiendas: {
      label: "The network",
      title: "Stores you'll love to visit",
      slides: [
        { label: "Storefront" },
        { label: "Fruit & veg" },
        { label: "Bakery" },
        { label: "Drinks" },
        { label: "Snacks" },
        { label: "Checkout" },
        { label: "Deli" },
        { label: "Coffee" },
      ],
    },
    lider: {
      title: "Choose a leading network",
      body: [
        "Being part of the network means you're not alone. Behind your store there's technology, a human team, and a community of store owners who share what works.",
        "We combine operations with artificial intelligence, data that builds your financial track record, and products that help you grow. All in one place, designed for your store to grow sustainably.",
        "We support you before opening, at launch, day to day, and when it's time to expand. Your success is our business model.",
      ],
    },
  },

  cta: {
    label: "Take the first step",
    title: "Ready to have your own store?",
    subtitle: "Tell us about yourself and a specialist will explain how to join the network.",
    button: "Learn more",
    secondary: "Write to us",
    email: "juan@kreko.io",
  },

  pages: {
    modelo: {
      hero: {
        label: "The franchise",
        title: "The franchise model",
        subtitle: "A low-risk, high-profitability model backed by technology, data, and support.",
      },
      blocks: [
        {
          type: "textImage",
          label: "How it works",
          title: "Three layers that hold up your franchise",
          body: [
            "Co-pilot: smart guidance that works with you on purchasing, inventory, pricing, and cash, so you make better decisions every day.",
            "Operations: proven processes, suppliers, and tools, ready so your store runs from day one without improvising.",
            "Recognized brand: lean on a brand customers trust and join a network that grows and shares what works.",
          ],
          imageSide: "right",
          photoLabel: "Store",
          image: "/images/tablero.png",
          ratio: "aspect-[1200/630]",
          cta: { label: "Franchise types", href: "/en/tipos" },
        },
        {
          type: "points",
          label: "Advantages",
          title: "Why this model works",
          points: [
            { title: "Accessible investment", description: "Start with less capital than you think." },
            { title: "Operational simplicity", description: "Technology does the heavy lifting for you." },
            { title: "Profitability", description: "Data that improves your margins every day." },
            { title: "Full support", description: "A human team and a co-pilot always with you." },
          ],
        },
        {
          type: "points",
          label: "How we support you",
          title: "An end-to-end service, step by step",
          intro: "Four stages built so you're never without support.",
          points: [
            { title: "Preparation & diagnosis", description: "We understand your store before we begin." },
            { title: "Launch", description: "We set everything up so you operate from day one." },
            { title: "Daily management", description: "Your co-pilot for the day-to-day business." },
            { title: "Growth & expansion", description: "Once we know you, we take you further." },
          ],
        },
        {
          type: "textImage",
          title: "Training, tools, and team",
          body: [
            "Access all of our know-how, with theory and in-store practice.",
            "Easy-to-use technology and a human team that backs you up constantly.",
          ],
          imageSide: "right",
          photoLabel: "Team",
        },
        { type: "cta", title: "Ready to start with real support?", button: "Learn more" },
      ],
    },
    tipos: {
      hero: {
        label: "The franchise",
        title: "Franchise types",
        subtitle: "Choose the format that best fits your city and your goal.",
      },
      blocks: [
        {
          type: "cards",
          label: "Formats",
          title: "A format for every entrepreneur",
          cards: [
            { title: "Neighborhood store", tag: "Essential", href: "/en/contacto" },
            { title: "Proximity store", tag: "Standard", href: "/en/contacto" },
            { title: "Express store", tag: "Compact", href: "/en/contacto" },
          ],
        },
        {
          type: "textImage",
          title: "We help you choose",
          body: [
            "We analyze your area, budget, and goals to recommend the ideal format.",
            "Every format includes the same support: technology, training, and assistance.",
          ],
          imageSide: "left",
          photoLabel: "Format",
        },
        { type: "cta", title: "Not sure which to choose?", button: "We'll advise you" },
      ],
    },
    "como-abrir": {
      hero: {
        label: "Open your store",
        title: "How to open your store, step by step",
        subtitle:
          "From your profile to opening day: a clear, supported process with all your questions answered.",
      },
      blocks: [
        {
          type: "points",
          label: "We're looking for you",
          title: "Does this sound like you?",
          points: [
            { title: "Entrepreneur", description: "You want your own business and to make your own calls." },
            { title: "Personable", description: "You enjoy connecting with people in your neighborhood." },
            { title: "Persistent", description: "You're willing to work for your dream." },
            { title: "Open to learning", description: "You want technology on your side." },
          ],
        },
        {
          type: "textImage",
          title: "No prior experience needed",
          body: [
            "We train you from scratch and support you every step of the way.",
            "What matters is attitude; we provide the tools.",
          ],
          imageSide: "left",
          photoLabel: "Franchisee",
        },
        {
          type: "points",
          label: "The process",
          title: "Four steps to your opening",
          points: [
            { title: "1. We talk", description: "Tell us about yourself and your city." },
            { title: "2. Tailored plan", description: "We design the business plan with you." },
            { title: "3. We prepare the store", description: "We set up tools and train your team." },
            { title: "4. You open!", description: "We support you closely during the first weeks." },
          ],
        },
        {
          type: "stats",
          title: "What to expect when you join Kreko",
          stats: [
            { value: "Weeks", label: "not months to start operating" },
            { value: "Community", label: "you work connected with other businesses" },
            { value: "1:1", label: "personalized support" },
            { value: "100%", label: "sourcing and technology" },
          ],
        },
        {
          type: "textImage",
          label: "The first weeks",
          title: "We get you ready to operate from day one",
          body: [
            "We leave your store ready to operate and connect every tool.",
            "A specialized team supports you closely during the first weeks.",
          ],
          imageSide: "right",
          photoLabel: "Opening",
        },
        {
          type: "points",
          title: "What the opening includes",
          points: [
            { title: "Store ready", description: "Everything set to open." },
            { title: "Tools connected", description: "POS, data, and co-pilot up and running." },
            { title: "Final training", description: "Your team ready to serve." },
            { title: "Close support", description: "We solve any hiccup." },
          ],
        },
        {
          type: "faq",
          label: "FAQ",
          title: "What people ask us most",
          items: [
            { q: "Do I need prior experience?", a: "No. We train you from scratch and support you throughout the process." },
            { q: "How much capital do I need?", a: "Less than you think. We design an accessible, tailored plan." },
            { q: "How long does opening take?", a: "Weeks, not months. We guide you for a smooth process." },
            { q: "What happens after I open?", a: "We stay with you day to day and when you want to grow." },
            { q: "What does the franchise model include?", a: "Technology, training, support, and tools to run and grow your store." },
          ],
        },
        { type: "cta", title: "Shall we start your process?", button: "Learn more" },
      ],
    },
    actualidad: {
      hero: {
        label: "News",
        title: "Blog, events, and webinars",
        subtitle: "Stories from the network, product updates, and live sessions.",
      },
      blocks: [
        {
          type: "cards",
          label: "Latest",
          title: "Stories and updates",
          cards: [
            { title: "Store owners who transformed their business", tag: "Stories", href: "/en/actualidad" },
            { title: "How a strong model changed a neighborhood store", tag: "Model", href: "/en/actualidad" },
            { title: "New tools to manage your inventory", tag: "Product", href: "/en/actualidad" },
            { title: "Webinar: keys to opening your first store", tag: "Events", href: "/en/actualidad" },
            { title: "The Kreko Score explained in 3 minutes", tag: "Data", href: "/en/actualidad" },
            { title: "Expansion: new stores in the network", tag: "Growth", href: "/en/actualidad" },
          ],
        },
        { type: "cta", title: "Want to stay up to date?", button: "Subscribe" },
      ],
    },
  },

  readMore: "Read more",

  contactPage: {
    title: "Let's talk about your store",
    subtitle:
      "Leave us your details and a specialist will reach out to support you every step of the way.",
  },

  footer: {
    description:
      "The operating and financial system that supports your store every step of the way: operations, data, and support.",
    columns: [
      {
        title: "The franchise",
        links: [
          { label: "The franchise model", href: "/en/modelo" },
          { label: "Franchise types", href: "/en/tipos" },
        ],
      },
      {
        title: "Open your store",
        links: [
          { label: "How to open your store", href: "/en/como-abrir" },
          { label: "FAQ", href: "/en/como-abrir" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "News", href: "/en/actualidad" },
          { label: "Contact", href: "/en/contacto" },
        ],
      },
    ],
    legal: [
      { label: "Legal notice", href: "#" },
      { label: "Privacy policy", href: "#" },
      { label: "Cookies", href: "#" },
    ],
    contact: "juan@kreko.io",
    rights: "All rights reserved.",
  },

  langSwitch: "ES",
};

export default en;
