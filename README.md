# Kreko — Servicio al franquiciado

Landing page del programa de acompañamiento al franquiciado de Kreko. Construida con Next.js 16 + Tailwind CSS 4, con el look & feel de [kreko.io](https://kreko.io) y contenido inspirado en la estructura de servicio integral al franquiciado.

## Stack

- **Next.js 16** (App Router, `proxy.ts` en lugar de `middleware.ts`)
- **Tailwind CSS 4**
- **i18n** español / inglés vía `app/[locale]/` y diccionarios en `lib/dictionaries/`

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). La app redirige a `/es` o `/en` según el idioma del navegador.

## Estructura

- `app/[locale]/page.tsx` — home con las secciones: Hero, Trust, Phases, Pillars, CTA
- `app/[locale]/contacto/` — página de contacto con formulario de HubSpot
- `components/sections/` — secciones de la landing
- `components/layout/` — Navbar, Footer, MobileMenu
- `lib/dictionaries/{es,en}.ts` — todo el texto de la UI (nunca hardcodeado en componentes)

## Personalizar

- **Textos:** edita `lib/dictionaries/es.ts` y `en.ts`.
- **Colores / tipografía:** `app/globals.css` (paleta kreko: acento `#F4946C`, navy `#3B4559`).
- **Formulario de contacto:** `app/[locale]/contacto/HubSpotForm.tsx`.
