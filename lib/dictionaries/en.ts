import { Dictionary } from "./types";

const en: Dictionary = {
  nav: {
    program: "The program",
    phases: "How we support you",
    support: "Support",
    contact: "Contact",
    cta: "I want my store",
  },
  hero: {
    label: "Franchisee service",
    title: "You never walk the path alone.",
    subtitle:
      "We support you every step of the way: from opening your store to running it day to day and growing it. Technology, training, and a human team always by your side.",
    cta: "Learn more",
    ctaSecondary: "How to start",
  },
  trust: {
    label: "Why trust us",
    title: "We've walked the path you want to start today.",
    subtitle:
      "We don't hand you a brand and leave you alone. We give you a complete support system designed for your store to thrive.",
    stats: [
      { value: "8 in 10", label: "store owners see their future growing with us" },
      { value: "+10%", label: "average monthly sales growth" },
      { value: "0%", label: "defaults on the credit we've deployed" },
      { value: "24/7", label: "your co-pilot, always available" },
    ],
  },
  phases: {
    label: "How we support you",
    title: "An end-to-end service, step by step.",
    subtitle:
      "Four stages built so you're never without support: before opening, at launch, in daily operations, and as you grow.",
    items: [
      {
        number: "01",
        title: "Preparation & diagnosis",
        tagline: "We understand your store before we begin.",
        services: [
          "Personalized advice from a specialist",
          "Tailored business analysis and plan",
          "Goal setting and opportunity mapping",
          "Initial training for you and your team",
        ],
      },
      {
        number: "02",
        title: "Launch",
        tagline: "We set everything up so you operate from day one.",
        services: [
          "Store ready to operate",
          "Tool setup and data connection",
          "Close support during the first weeks",
          "Specialized teams by your side",
        ],
      },
      {
        number: "03",
        title: "Daily management",
        tagline: "Your co-pilot for the day-to-day business.",
        services: [
          "Smart assistant for purchasing and inventory",
          "Cash and cashflow control in one place",
          "Ongoing training in operations and management",
          "Permanent support whenever you need it",
        ],
      },
      {
        number: "04",
        title: "Growth & credit",
        tagline: "Once we know you, we take you further.",
        services: [
          "Access to fair, fast credit",
          "Margin and ratio optimization",
          "Financial management advice",
          "Expansion and new store openings",
        ],
      },
    ],
  },
  pillars: {
    label: "Three pillars of support",
    title: "Everything you need, in one place.",
    subtitle:
      "Training, tools, and a human team. Three pillars that back you up at every moment.",
    items: [
      {
        title: "Training",
        description:
          "Access all of our know-how: theory and in-store practice combined so you learn what truly works.",
      },
      {
        title: "Tools",
        description:
          "App, dashboard, alerts, and real-time data. Powerful, easy-to-use technology to make better decisions.",
      },
      {
        title: "Team",
        description:
          "A team of professionals and a community of store owners like you, ready to support you constantly.",
      },
    ],
  },
  cta: {
    label: "Take the first step",
    title: "Your store deserves to grow. We help you do it.",
    subtitle:
      "Tell us about your business and we'll show you how this support can take your store to the next level.",
    button: "Learn more",
    secondary: "Write to us",
    email: "juan@kreko.io",
  },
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
        title: "Program",
        links: [
          { label: "How we support you", href: "#phases" },
          { label: "Pillars of support", href: "#pillars" },
          { label: "How to start", href: "#cta" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Contact", href: "/en/contacto" },
          { label: "kreko.io", href: "https://kreko.io" },
        ],
      },
    ],
    contact: "juan@kreko.io",
    rights: "All rights reserved.",
  },
  langSwitch: "ES",
};

export default en;
