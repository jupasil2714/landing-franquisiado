import { Dictionary } from "./types";

const es: Dictionary = {
  nav: {
    cta: "Quiero saber más",
    ctaHref: "/es/contacto",
    items: [
      {
        label: "La franquicia",
        href: "/es/modelo",
        children: [
          { label: "El modelo de franquicia", href: "/es/modelo" },
          { label: "Tipos de franquicia", href: "/es/tipos" },
        ],
      },
      { label: "Cómo abrir tu tienda", href: "/es/como-abrir" },
      { label: "Actualidad", href: "/es/actualidad" },
      { label: "Contacto", href: "/es/contacto" },
    ],
  },

  home: {
    hero: {
      label: "Programa de franquicias",
      title: "Tu tienda merece crecer. Nosotros te ayudamos.",
      subtitle:
        "Únete a la red de tiendas que operan con tecnología, datos y un modelo probado. Te acompañamos en cada paso: desde la apertura hasta el crecimiento.",
      cta: "Quiero saber más",
      ctaSecondary: "Cómo abrir tu tienda",
    },
    stats: [
      { value: "1ª", label: "red de tiendas inteligentes de barrio de Colombia" },
      { value: "+10%", label: "de crecimiento mensual promedio en ventas" },
      { value: "24/7", label: "Soporte operativo" },
    ],
    emprendedores: {
      label: "Buscamos emprendedores",
      title: "Si quieres tener tu propia tienda, este es tu lugar.",
      body: [
        "No necesitas experiencia previa ni un gran capital. Necesitas ganas de crecer y un socio que te respalde.",
        "Te damos la tecnología, la formación y el acompañamiento para que tu tienda funcione desde el primer día. Tú pones el sueño; nosotros, las herramientas.",
      ],
      image: "/images/tienda.png",
      cta: { label: "Descubre el perfil", href: "/es/como-abrir" },
    },
    modelo: {
      image: "/images/tienda.png",
      label: "El modelo",
      title: "Un modelo pensado para que te vaya bien.",
      intro:
        "Diseñamos cada detalle para reducir tu riesgo y acelerar tu rentabilidad.",
      points: [
        {
          title: "Inversión accesible",
          description: "Empieza con menos capital del que imaginas.",
        },
        {
          title: "Simplicidad",
          description: "Operación clara y herramientas que hacen el trabajo pesado.",
        },
        {
          title: "Rentabilidad",
          description: "Mejores márgenes con datos que guían tus decisiones.",
        },
        {
          title: "Acompañamiento",
          description: "Un equipo y un copiloto contigo en todo momento.",
        },
      ],
      cta: { label: "Descubre cómo", href: "/es/modelo" },
    },
    cifras: {
      title: "La red en cifras",
      body: [
        "Cada transacción construye la identidad financiera de tu tienda. Con esos datos desbloqueamos productos financieros que te pueden ayudar a crecer a futuro.",
        "Tiendas activas y rentables que te permiten emprender y poder lograr que tu negocio sobreviva en el tiempo.",
      ],
    },
    noticias: {
      label: "Actualidad",
      title: "Lo último de la red",
      cards: [
        { title: "Historias de tenderos que transformaron su negocio", tag: "Historias", href: "/es/actualidad", image: "/images/kreko-blog-historias.png" },
        { title: "Cómo un buen modelo cambió una tienda de barrio", tag: "Modelo", href: "/es/actualidad", image: "/images/kreko-blog-modelo.png" },
        { title: "Nuevas herramientas para gestionar tu inventario", tag: "Producto", href: "/es/actualidad", image: "/images/kreko-blog-producto.png" },
        { title: "Webinar: claves para abrir tu primera tienda", tag: "Eventos", href: "/es/actualidad", image: "/images/kreko-blog-eventos.png" },
      ],
      cta: { label: "Ver toda la actualidad", href: "/es/actualidad" },
    },
    webinars: {
      title: "Webinars para futuros franquiciados",
      subtitle:
        "Sesiones en vivo donde te contamos cómo abrir y hacer crecer tu tienda.",
      cta: "Descúbrelos",
    },
    tiendas: {
      label: "La red",
      title: "Tiendas que dan gusto visitar",
      slides: [
        { label: "Tienda 10", image: "/images/buendiatrinidad.png"},
        { label: "Tienda 8", image: "/images/distritograf.png"},
        { label: "Tienda 5", image: "/images/trinidadgalan.png"},
        { label: "Tienda 9", image: "/images/camelias.png"},
        { label: "Snacks", image: "/images/camelias.png"},
        { label: "Caja", image: "/images/camelias.png"},
        { label: "Charcutería", image: "/images/camelias.png"},
        { label: "Café", image: "/images/camelias.png"},
      ],
    },
    lider: {
      title: "Elige una red líder",
      body: [
        "Ser parte de la red significa no estar solo. Detrás de tu tienda hay tecnología, un equipo humano y una comunidad de tenderos que comparten lo que funciona.",
        "Combinamos operación con inteligencia artificial, datos que construyen tu historial financiero y productos que te ayudan a crecer. Todo en un solo lugar, pensado para que tu tienda crezca de forma sostenible.",
        "Te acompañamos antes de abrir, en la puesta en marcha, en el día a día y cuando llega el momento de expandirte. Tu éxito es nuestro modelo de negocio.",
      ],
    },
  },

  cta: {
    label: "Da el primer paso",
    title: "¿List@ para tener tu propia tienda?",
    subtitle:
      "Cuéntanos sobre ti y un especialista te explicará cómo unirte a la red.",
    button: "Quiero saber más",
    secondary: "Escríbenos",
    email: "juan@kreko.io",
  },

  pages: {
    modelo: {
      hero: {
        label: "La franquicia",
        title: "El modelo de franquicia",
        subtitle:
          "Un modelo de bajo riesgo y alta rentabilidad, respaldado por tecnología, datos y acompañamiento.",
      },
      blocks: [
        {
          type: "textImage",
          label: "Cómo funciona",
          title: "Tres capas que sostienen tu franquicia",
          body: [
            "Copiloto: una inteligencia que trabaja contigo y te guía en compras, inventario, precios y caja, para que tomes mejores decisiones cada día.",
            "Operativa: procesos, proveedores y herramientas ya probados, listos para que tu tienda funcione desde el primer día sin improvisar.",
            "Marca reconocida: te respaldas en una marca en la que los clientes confían y entras a una red que crece y comparte lo que funciona.",
          ],
          imageSide: "right",
          photoLabel: "Tienda",
          image: "/images/tablero.png",
          ratio: "aspect-[1200/630]",
          cta: { label: "Tipos de franquicia", href: "/es/tipos" },
        },
        {
          type: "points",
          label: "Ventajas",
          title: "Por qué este modelo funciona",
          points: [
            { title: "Inversión accesible", description: "Empieza con menos capital del que imaginas." },
            { title: "Simplicidad operativa", description: "La tecnología hace el trabajo pesado por ti." },
            { title: "Rentabilidad", description: "Datos que mejoran tus márgenes cada día." },
            { title: "Acompañamiento total", description: "Un equipo humano y un copiloto siempre contigo." },
          ],
        },
        {
          type: "points",
          label: "Cómo te acompañamos",
          title: "Un servicio integral, paso a paso",
          intro: "Cuatro etapas pensadas para que nunca te falte apoyo.",
          points: [
            { title: "Preparación y diagnóstico", description: "Entendemos tu tienda antes de empezar." },
            { title: "Puesta en marcha", description: "Activamos todo para que operes desde el primer día." },
            { title: "Gestión diaria", description: "Tu copiloto en el día a día del negocio." },
            { title: "Crecimiento y expansión", description: "Cuando te conocemos, te llevamos más lejos." },
          ],
        },
        {
          type: "textImage",
          title: "Formación, herramientas y equipo",
          body: [
            "Accede a todo nuestro conocimiento, con teoría y práctica en tienda.",
            "Tecnología fácil de usar y un equipo humano que te respalda de forma constante.",
          ],
          imageSide: "right",
          photoLabel: "Equipo", image: "/images/equipo.jpeg",
        },
        { type: "cta", title: "¿List@ para empezar con apoyo real?", button: "Quiero saber más" },
      ],
    },
    tipos: {
      hero: {
        label: "La franquicia",
        title: "Tipos de franquicia",
        subtitle: "Elige el formato que mejor se ajusta a tu ciudad y a tu objetivo.",
      },
      blocks: [
        {
          type: "cards",
          label: "Formatos",
          title: "Un formato para cada emprendedor",
          cards: [
            { title: "Tienda de barrio", tag: "Esencial", href: "/es/contacto" },
            { title: "Tienda de proximidad", tag: "Estándar", href: "/es/contacto" },
            { title: "Tienda express", tag: "Compacto", href: "/es/contacto" },
          ],
        },
        {
          type: "textImage",
          title: "Te ayudamos a elegir",
          body: [
            "Analizamos tu zona, tu presupuesto y tus metas para recomendarte el formato ideal.",
            "Cada formato incluye el mismo acompañamiento: tecnología, formación y soporte.",
          ],
          imageSide: "left",
          photoLabel: "Formato",
        },
        { type: "cta", title: "¿No sabes cuál elegir?", button: "Te asesoramos" },
      ],
    },
    "como-abrir": {
      hero: {
        label: "Cómo abrir tu tienda",
        title: "Cómo abrir tu tienda, paso a paso",
        subtitle:
          "Desde tu perfil hasta la apertura: un proceso claro y acompañado, con todas tus dudas resueltas.",
      },
      blocks: [
        {
          type: "points",
          label: "Te buscamos a ti",
          title: "¿Te identificas?",
          points: [
            { title: "Emprendedor", description: "Quieres tu propio negocio y tomar tus decisiones." },
            { title: "Cercano", description: "Te gusta el trato con la gente de tu barrio." },
            { title: "Constante", description: "Estás dispuesto a trabajar por tu sueño." },
            { title: "Abierto a aprender", description: "Quieres usar tecnología a tu favor." },
          ],
        },
        {
          type: "textImage",
          title: "No necesitas experiencia previa",
          body: [
            "Te formamos desde cero y te acompañamos en cada paso.",
            "Lo importante es la actitud; las herramientas las ponemos nosotros.",
          ],
          imageSide: "left",
          photoLabel: "Franquiciado", image: "/images/usuario.png",
        },
        {
          type: "points",
          label: "El proceso",
          title: "Cuatro pasos hasta tu apertura",
          points: [
            { title: "1. Conversamos", description: "Cuéntanos sobre ti y tu ciudad." },
            { title: "2. Plan a tu medida", description: "Diseñamos el plan de negocio contigo." },
            { title: "3. Preparamos la tienda", description: "Instalamos herramientas y formamos a tu equipo." },
            { title: "4. ¡Abres!", description: "Te acompañamos de cerca las primeras semanas." },
          ],
        },
        {
          type: "stats",
          title: "Lo que puedes esperar al unirte a Kreko",
          stats: [
            { value: "Semanas", label: "y no meses para empezar a operar" },
            { value: "Comunidad", label: "trabajas conectado con otros negocios" },
            { value: "1:1", label: "acompañamiento personalizado" },
            { value: "100%", label: "abastecimiento y tecnología" },
          ],
        },
        {
          type: "textImage",
          label: "Las primeras semanas",
          title: "Te activamos para que operes desde el día uno",
          body: [
            "Dejamos tu tienda lista para operar y conectamos todas las herramientas.",
            "Un equipo especializado te acompaña de cerca durante las primeras semanas.",
          ],
          imageSide: "right",
          photoLabel: "Apertura", image: "/images/tiendaadentro.jpeg" ,
        },
        {
          type: "points",
          title: "Qué incluye la apertura",
          points: [
            { title: "Tienda lista", description: "Todo preparado para abrir." },
            { title: "Herramientas conectadas", description: "POS, datos y copiloto funcionando." },
            { title: "Formación final", description: "Tu equipo listo para atender." },
            { title: "Soporte cercano", description: "Resolvemos cualquier imprevisto." },
          ],
        },
        {
          type: "faq",
          label: "FAQ",
          title: "Lo que más nos preguntan",
          items: [
            { q: "¿Necesito experiencia previa?", a: "No. Te formamos desde cero y te acompañamos en todo el proceso. Con Kreko te encargas de atender a tus clientes, nosotros del resto" },
            { q: "¿Cuánto capital necesito?", a: "Menos del que imaginas. Diseñamos un plan accesible y a tu medida. Una tienda puede tener un valor desde 30M a 50M dependiendo del tamaño" },
            { q: "¿Cuánto tarda la apertura?", a: "Semanas, no meses. Te guiamos para que el proceso sea ágil. Kreko te entrega la tienda lista para operar, tu solo te entrenas para tomar tu neogcio" },
            { q: "¿Qué pasa después de abrir?", a: "Seguimos contigo en el día a día y cuando quieras crecer. Nosotros somos tu socio, es una franquicia que forma parte de una red" },
            { q: "¿Qué incluye el modelo de franquicia?", a: "Tecnología, formación, marca, acompañamiento y herramientas para operar y hacer crecer tu tienda." },
            { q: "¿Ustedes abastecen los productos?", a: "Ya contamos con negociaciones y relaciones directas con los proveedores, por lo que te ayudamos a construir toda la red necesaria para una tienda bien abastecida" },
            { q: "¿Qué financiación puedo obtener?", a: "Te podemos ayudar con capital de trabajo a 7-15 dias, con el objetivo de que puedeas abastecer tu negocio si suben las ventas." },
            { q: "¿En que consiste la tecnología?", a: "Imaginate que tienes una oficina administrativa, gente ayudandote con pedidos, precios, contabilidad, finanzas. Esto todo lo hacemos con agentes que te ayudan 24/7" },
          ],
        },
        { type: "cta", title: "¿Empezamos tu proceso?", button: "Quiero saber más" },
      ],
    },
    actualidad: {
      hero: {
        label: "Actualidad",
        title: "Blog, eventos y webinars",
        subtitle: "Historias de la red, novedades de producto y sesiones en vivo.",
      },
      blocks: [
        {
          type: "cards",
          label: "Lo último",
          title: "Historias y novedades",
          cards: [
            { title: "Historias de tenderos que transformaron su negocio", tag: "Historias", href: "/es/actualidad" },
            { title: "Cómo un buen modelo cambió una tienda de barrio", image: "/images/kreko-log.modelo.svg", tag: "Modelo", href: "/es/actualidad" },
            { title: "Nuevas herramientas para gestionar tu inventario", tag: "Producto", href: "/es/actualidad" },
            { title: "Webinar: claves para abrir tu primera tienda", tag: "Eventos", href: "/es/actualidad" },
            { title: "El Kreko Score explicado en 3 minutos", tag: "Datos", href: "/es/actualidad" },
            { title: "Expansión: nuevas tiendas en la red", tag: "Crecimiento", href: "/es/actualidad" },
          ],
        },
        { type: "cta", title: "¿Quieres estar al día?", button: "Suscríbete" },
      ],
    },
  },

  readMore: "Leer más",

  contactPage: {
    title: "Hablemos de tu tienda",
    subtitle:
      "Déjanos tus datos y un especialista se pondrá en contacto contigo para acompañarte en cada paso.",
  },

  footer: {
    description:
      "El sistema operativo y financiero que acompaña a tu tienda en cada paso: operación, datos y acompañamiento.",
    columns: [
      {
        title: "La franquicia",
        links: [
          { label: "El modelo de franquicia", href: "/es/modelo" },
          { label: "Tipos de franquicia", href: "/es/tipos" },
        ],
      },
      {
        title: "Cómo abrir tu tienda",
        links: [
          { label: "Cómo abrir tu tienda", href: "/es/como-abrir" },
          { label: "Preguntas frecuentes", href: "/es/como-abrir" },
        ],
      },
      {
        title: "Recursos",
        links: [
          { label: "Actualidad", href: "/es/actualidad" },
          { label: "Contacto", href: "/es/contacto" },
        ],
      },
    ],
    legal: [
      { label: "Aviso legal", href: "#" },
      { label: "Política de privacidad", href: "#" },
      { label: "Cookies", href: "#" },
    ],
    contact: "juan@kreko.io",
    rights: "Todos los derechos reservados.",
  },

  langSwitch: "EN",
};

export default es;
