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
          { label: "Support service", href: "/en/acompanamiento" },
        ],
      },
      {
        label: "Open your store",
        href: "/en/como-abrir",
        children: [
          { label: "Franchisee profile", href: "/en/perfil" },
          { label: "How to open your store", href: "/en/como-abrir" },
          { label: "Opening support", href: "/en/apertura" },
          { label: "FAQ", href: "/en/preguntas" },
        ],
      },
      {
        label: "Leaders",
        href: "/en/grupo",
        children: [
          { label: "Our group", href: "/en/grupo" },
          { label: "Closer every day", href: "/en/cobertura" },
        ],
      },
      { label: "News", href: "/en/actualidad" },
      { label: "Contact", href: "/en/contacto" },
    ],
  },

  home: {
    hero: {
      label: "Franchise program",
      title: "Your store deserves to grow. We help you do it.",
      subtitle:
        "Join the network of stores that run on technology, data, and credit. We support you every step of the way: from opening to growth.",
      cta: "Learn more",
      ctaSecondary: "How to open your store",
    },
    stats: [
      { value: "#1", label: "smart neighborhood-store network in LATAM" },
      { value: "+10%", label: "average monthly sales growth" },
      { value: "0%", label: "defaults on the credit deployed" },
      { value: "24/7", label: "your co-pilot, always available" },
    ],
    emprendedores: {
      label: "We're looking for entrepreneurs",
      title: "If you want your own store, this is your place.",
      body: [
        "You don't need prior experience or a lot of capital. You need the drive to grow and a partner who backs you.",
        "We provide the technology, training, and credit so your store works from day one. You bring the dream; we bring the tools.",
      ],
      cta: { label: "Discover the profile", href: "/en/perfil" },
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
        "Every transaction builds your store's financial identity. With that data we unlock credit traditional banks can't see.",
        "Active, retained stores, credit deployed with zero defaults, and steady monthly growth: that's how we know the model works.",
      ],
    },
    noticias: {
      label: "News",
      title: "Latest from the network",
      cards: [
        { title: "Store owners who transformed their business", tag: "Stories", href: "/en/actualidad" },
        { title: "How fair credit changed a neighborhood store", tag: "Credit", href: "/en/actualidad" },
        { title: "New tools to manage your inventory", tag: "Product", href: "/en/actualidad" },
        { title: "Webinar: keys to opening your first store", tag: "Events", href: "/en/actualidad" },
        { title: "The Kreko Score explained in 3 minutes", tag: "Data", href: "/en/actualidad" },
        { title: "Expansion: new stores in the network", tag: "Growth", href: "/en/actualidad" },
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
        "Storefront",
        "Fruit & veg",
        "Bakery",
        "Drinks",
        "Snacks",
        "Checkout",
        "Deli",
        "Coffee",
      ],
    },
    lider: {
      title: "Choose a leading network",
      body: [
        "Being part of the network means you're not alone. Behind your store there's technology, a human team, and a community of store owners who share what works.",
        "We combine operations with artificial intelligence, data that builds your financial track record, and credit tailored to you. All in one place, designed for your store to grow sustainably.",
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
        subtitle: "A low-risk, high-profitability model backed by technology, data, and credit.",
      },
      blocks: [
        {
          type: "textImage",
          label: "How it works",
          title: "Three layers working for your store",
          body: [
            "The co-pilot operates with you: purchasing, inventory, pricing, and cashflow in real time.",
            "Every transaction builds your financial track record. With that data, you access credit tailored to you.",
          ],
          imageSide: "right",
          photoLabel: "Store",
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
        { type: "cta", title: "Want to see the numbers for your case?", button: "Let's talk" },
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
            "Every format includes the same support: technology, training, and credit.",
          ],
          imageSide: "left",
          photoLabel: "Format",
        },
        { type: "cta", title: "Not sure which to choose?", button: "We'll advise you" },
      ],
    },
    acompanamiento: {
      hero: {
        label: "The franchise",
        title: "Support service",
        subtitle: "You never walk the path alone. We support you before, during, and after opening.",
      },
      blocks: [
        {
          type: "points",
          label: "How we support you",
          title: "An end-to-end service, step by step",
          intro: "Four stages built so you're never without support.",
          points: [
            { title: "Preparation & diagnosis", description: "We understand your store before we begin." },
            { title: "Launch", description: "We set everything up so you operate from day one." },
            { title: "Daily management", description: "Your co-pilot for the day-to-day business." },
            { title: "Growth & credit", description: "Once we know you, we take you further." },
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
    perfil: {
      hero: {
        label: "Open your store",
        title: "Franchisee profile",
        subtitle: "We're not looking for a résumé. We're looking for the drive to grow.",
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
        { type: "cta", title: "Can you see yourself running your store?", button: "Take the first step" },
      ],
    },
    "como-abrir": {
      hero: {
        label: "Open your store",
        title: "How to open your store, step by step",
        subtitle: "A clear, supported process from the first meeting to opening day.",
      },
      blocks: [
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
          title: "What to expect",
          stats: [
            { value: "Weeks", label: "not months to start operating" },
            { value: "0", label: "endless paperwork: we guide you through it all" },
            { value: "1:1", label: "personalized support" },
          ],
        },
        { type: "cta", title: "Shall we start your process?", button: "Learn more" },
      ],
    },
    apertura: {
      hero: {
        label: "Open your store",
        title: "Opening support",
        subtitle: "On opening day you're not alone: a specialized team is with you.",
      },
      blocks: [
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
          title: "What's included",
          points: [
            { title: "Store ready", description: "Everything set to open." },
            { title: "Tools connected", description: "POS, data, and co-pilot up and running." },
            { title: "Final training", description: "Your team ready to serve." },
            { title: "Close support", description: "We solve any hiccup." },
          ],
        },
        { type: "cta", title: "Want to open with real support?", button: "Let's talk" },
      ],
    },
    preguntas: {
      hero: {
        label: "Open your store",
        title: "Frequently asked questions",
        subtitle: "We answer the most common questions before you take the step.",
      },
      blocks: [
        {
          type: "faq",
          label: "FAQ",
          title: "What people ask us most",
          items: [
            { q: "Do I need prior experience?", a: "No. We train you from scratch and support you throughout the process." },
            { q: "How much capital do I need?", a: "Less than you think. We design an accessible, tailored plan." },
            { q: "How long does opening take?", a: "Weeks, not months. We guide you for a smooth process." },
            { q: "What happens after I open?", a: "We stay with you day to day and when you want to grow." },
            { q: "How does the credit work?", a: "Your data builds your track record and unlocks credit tailored to you." },
          ],
        },
        { type: "cta", title: "Have another question?", button: "Write to us" },
      ],
    },
    grupo: {
      hero: {
        label: "Leaders",
        title: "Our group",
        subtitle: "Technology, fintech, and retail at the service of neighborhood stores.",
      },
      blocks: [
        {
          type: "richtext",
          title: "Who we are",
          body: [
            "We build the operating and financial system for neighborhood stores in LATAM.",
            "We combine operations with artificial intelligence, data that creates a financial track record, and credit tailored to each store. Our goal is for every store owner to compete and grow.",
          ],
        },
        {
          type: "stats",
          stats: [
            { value: "3.7M", label: "stores in LATAM" },
            { value: "740K", label: "new stores every year" },
            { value: "LATAM", label: "the market we want to transform" },
          ],
        },
        { type: "cta", title: "Want to be part of it?", button: "Join the network" },
      ],
    },
    cobertura: {
      hero: {
        label: "Leaders",
        title: "Closer every day",
        subtitle: "We grow neighborhood by neighborhood, city by city.",
      },
      blocks: [
        {
          type: "textImage",
          label: "Coverage",
          title: "A network that grows with you",
          body: [
            "We add new stores every month and bring the network to more neighborhoods.",
            "Wherever you open your store, we bring technology, credit, and support.",
          ],
          imageSide: "left",
          photoLabel: "Map",
        },
        { type: "cta", title: "Is your neighborhood ready for a smart store?", button: "Learn more" },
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
            { title: "How fair credit changed a neighborhood store", tag: "Credit", href: "/en/actualidad" },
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
      "The operating and financial system that supports your store every step of the way: operations, data, and credit.",
    columns: [
      {
        title: "The franchise",
        links: [
          { label: "The franchise model", href: "/en/modelo" },
          { label: "Franchise types", href: "/en/tipos" },
          { label: "Support service", href: "/en/acompanamiento" },
        ],
      },
      {
        title: "Open your store",
        links: [
          { label: "Franchisee profile", href: "/en/perfil" },
          { label: "How to open your store", href: "/en/como-abrir" },
          { label: "Opening support", href: "/en/apertura" },
          { label: "FAQ", href: "/en/preguntas" },
        ],
      },
      {
        title: "Leaders",
        links: [
          { label: "Our group", href: "/en/grupo" },
          { label: "Closer every day", href: "/en/cobertura" },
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
