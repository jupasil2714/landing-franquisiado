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
          { label: "Servicio de acompañamiento", href: "/es/acompanamiento" },
        ],
      },
      {
        label: "Cómo abrir tu tienda",
        href: "/es/como-abrir",
        children: [
          { label: "Perfil del franquiciado", href: "/es/perfil" },
          { label: "Cómo abrir tu tienda", href: "/es/como-abrir" },
          { label: "Acompañamiento en la apertura", href: "/es/apertura" },
          { label: "Preguntas frecuentes", href: "/es/preguntas" },
        ],
      },
      {
        label: "Líderes",
        href: "/es/grupo",
        children: [
          { label: "Nuestro grupo", href: "/es/grupo" },
          { label: "Cada día más cerca", href: "/es/cobertura" },
        ],
      },
      { label: "Actualidad", href: "/es/actualidad" },
      { label: "Contacto", href: "/es/contacto" },
    ],
  },

  home: {
    hero: {
      label: "Programa de franquicias",
      title: "Tu tienda merece crecer. Nosotros te ayudamos.",
      subtitle:
        "Únete a la red de tiendas que operan con tecnología, datos y crédito. Te acompañamos en cada paso: desde la apertura hasta el crecimiento.",
      cta: "Quiero saber más",
      ctaSecondary: "Cómo abrir tu tienda",
    },
    stats: [
      { value: "1ª", label: "red de tiendas inteligentes de barrio en LATAM" },
      { value: "+10%", label: "de crecimiento mensual promedio en ventas" },
      { value: "0%", label: "de impagos en los créditos desplegados" },
      { value: "24/7", label: "tu copiloto siempre disponible" },
    ],
    emprendedores: {
      label: "Buscamos emprendedores",
      title: "Si quieres tener tu propia tienda, este es tu lugar.",
      body: [
        "No necesitas experiencia previa ni un gran capital. Necesitas ganas de crecer y un socio que te respalde.",
        "Te damos la tecnología, la formación y el crédito para que tu tienda funcione desde el primer día. Tú pones el sueño; nosotros, las herramientas.",
      ],
      cta: { label: "Descubre el perfil", href: "/es/perfil" },
    },
    modelo: {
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
        "Cada transacción construye la identidad financiera de tu tienda. Con esos datos desbloqueamos crédito que la banca tradicional no ve.",
        "Tiendas activas y retenidas, créditos desplegados sin impagos y un crecimiento mensual sostenido: así medimos que el modelo funciona.",
      ],
    },
    noticias: {
      label: "Actualidad",
      title: "Lo último de la red",
      cards: [
        { title: "Historias de tenderos que transformaron su negocio", tag: "Historias", href: "/es/actualidad" },
        { title: "Cómo el crédito justo cambió una tienda de barrio", tag: "Crédito", href: "/es/actualidad" },
        { title: "Nuevas herramientas para gestionar tu inventario", tag: "Producto", href: "/es/actualidad" },
        { title: "Webinar: claves para abrir tu primera tienda", tag: "Eventos", href: "/es/actualidad" },
        { title: "El Kreko Score explicado en 3 minutos", tag: "Datos", href: "/es/actualidad" },
        { title: "Expansión: nuevas tiendas en la red", tag: "Crecimiento", href: "/es/actualidad" },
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
        "Fachada",
        "Frutas y verduras",
        "Panadería",
        "Bebidas",
        "Snacks",
        "Caja",
        "Charcutería",
        "Café",
      ],
    },
    lider: {
      title: "Elige una red líder",
      body: [
        "Ser parte de la red significa no estar solo. Detrás de tu tienda hay tecnología, un equipo humano y una comunidad de tenderos que comparten lo que funciona.",
        "Combinamos operación con inteligencia artificial, datos que construyen tu historial financiero y crédito a tu medida. Todo en un solo lugar, pensado para que tu tienda crezca de forma sostenible.",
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
          "Un modelo de bajo riesgo y alta rentabilidad, respaldado por tecnología, datos y crédito.",
      },
      blocks: [
        {
          type: "textImage",
          label: "Cómo funciona",
          title: "Tres capas que trabajan para tu tienda",
          body: [
            "El copiloto opera contigo: compras, inventario, precios y flujo de caja en tiempo real.",
            "Cada transacción construye tu historial financiero. Con esos datos, accedes a crédito a tu medida.",
          ],
          imageSide: "right",
          photoLabel: "Tienda",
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
        { type: "cta", title: "¿Quieres conocer los números de tu caso?", button: "Hablemos" },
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
            "Cada formato incluye el mismo acompañamiento: tecnología, formación y crédito.",
          ],
          imageSide: "left",
          photoLabel: "Formato",
        },
        { type: "cta", title: "¿No sabes cuál elegir?", button: "Te asesoramos" },
      ],
    },
    acompanamiento: {
      hero: {
        label: "La franquicia",
        title: "Servicio de acompañamiento",
        subtitle:
          "Nunca recorres el camino solo. Te acompañamos antes, durante y después de abrir.",
      },
      blocks: [
        {
          type: "points",
          label: "Cómo te acompañamos",
          title: "Un servicio integral, paso a paso",
          intro:
            "Cuatro etapas pensadas para que nunca te falte apoyo.",
          points: [
            { title: "Preparación y diagnóstico", description: "Entendemos tu tienda antes de empezar." },
            { title: "Puesta en marcha", description: "Activamos todo para que operes desde el primer día." },
            { title: "Gestión diaria", description: "Tu copiloto en el día a día del negocio." },
            { title: "Crecimiento y crédito", description: "Cuando te conocemos, te llevamos más lejos." },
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
          photoLabel: "Equipo",
        },
        { type: "cta", title: "¿List@ para empezar con apoyo real?", button: "Quiero saber más" },
      ],
    },
    perfil: {
      hero: {
        label: "Cómo abrir tu tienda",
        title: "Perfil del franquiciado",
        subtitle: "No buscamos un currículum. Buscamos ganas de crecer.",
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
          photoLabel: "Franquiciado",
        },
        { type: "cta", title: "¿Te ves al frente de tu tienda?", button: "Da el primer paso" },
      ],
    },
    "como-abrir": {
      hero: {
        label: "Cómo abrir tu tienda",
        title: "Cómo abrir tu tienda paso a paso",
        subtitle: "Un proceso claro y acompañado, desde la primera reunión hasta la apertura.",
      },
      blocks: [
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
          title: "Lo que puedes esperar",
          stats: [
            { value: "Semanas", label: "y no meses para empezar a operar" },
            { value: "0", label: "papeleo eterno: te guiamos en todo" },
            { value: "1:1", label: "acompañamiento personalizado" },
          ],
        },
        { type: "cta", title: "¿Empezamos tu proceso?", button: "Quiero saber más" },
      ],
    },
    apertura: {
      hero: {
        label: "Cómo abrir tu tienda",
        title: "Acompañamiento en la apertura",
        subtitle: "El día de la apertura no estás solo: un equipo especializado está contigo.",
      },
      blocks: [
        {
          type: "textImage",
          label: "Las primeras semanas",
          title: "Te activamos para que operes desde el día uno",
          body: [
            "Dejamos tu tienda lista para operar y conectamos todas las herramientas.",
            "Un equipo especializado te acompaña de cerca durante las primeras semanas.",
          ],
          imageSide: "right",
          photoLabel: "Apertura",
        },
        {
          type: "points",
          title: "Qué incluye",
          points: [
            { title: "Tienda lista", description: "Todo preparado para abrir." },
            { title: "Herramientas conectadas", description: "POS, datos y copiloto funcionando." },
            { title: "Formación final", description: "Tu equipo listo para atender." },
            { title: "Soporte cercano", description: "Resolvemos cualquier imprevisto." },
          ],
        },
        { type: "cta", title: "¿Quieres abrir con apoyo real?", button: "Hablemos" },
      ],
    },
    preguntas: {
      hero: {
        label: "Cómo abrir tu tienda",
        title: "Preguntas frecuentes",
        subtitle: "Resolvemos las dudas más comunes antes de dar el paso.",
      },
      blocks: [
        {
          type: "faq",
          label: "FAQ",
          title: "Lo que más nos preguntan",
          items: [
            { q: "¿Necesito experiencia previa?", a: "No. Te formamos desde cero y te acompañamos en todo el proceso." },
            { q: "¿Cuánto capital necesito?", a: "Menos del que imaginas. Diseñamos un plan accesible y a tu medida." },
            { q: "¿Cuánto tarda la apertura?", a: "Semanas, no meses. Te guiamos para que el proceso sea ágil." },
            { q: "¿Qué pasa después de abrir?", a: "Seguimos contigo en el día a día y cuando quieras crecer." },
            { q: "¿Cómo funciona el crédito?", a: "Tus datos construyen tu historial y desbloquean crédito a tu medida." },
          ],
        },
        { type: "cta", title: "¿Tienes otra duda?", button: "Escríbenos" },
      ],
    },
    grupo: {
      hero: {
        label: "Líderes",
        title: "Nuestro grupo",
        subtitle: "Tecnología, fintech y retail al servicio de las tiendas de barrio.",
      },
      blocks: [
        {
          type: "richtext",
          title: "Quiénes somos",
          body: [
            "Construimos el sistema operativo y financiero de las tiendas de barrio en LATAM.",
            "Unimos operación con inteligencia artificial, datos que crean historial financiero y crédito a la medida de cada tienda. Nuestro objetivo es que cada tendero pueda competir y crecer.",
          ],
        },
        {
          type: "stats",
          stats: [
            { value: "3.7M", label: "tiendas en LATAM" },
            { value: "740K", label: "tiendas nuevas cada año" },
            { value: "LATAM", label: "el mercado que queremos transformar" },
          ],
        },
        { type: "cta", title: "¿Quieres ser parte?", button: "Únete a la red" },
      ],
    },
    cobertura: {
      hero: {
        label: "Líderes",
        title: "Cada día más cerca",
        subtitle: "Crecemos barrio a barrio, ciudad a ciudad.",
      },
      blocks: [
        {
          type: "textImage",
          label: "Cobertura",
          title: "Una red que crece contigo",
          body: [
            "Sumamos nuevas tiendas cada mes y llevamos la red a más barrios.",
            "Donde abras tu tienda, llevamos tecnología, crédito y acompañamiento.",
          ],
          imageSide: "left",
          photoLabel: "Mapa",
        },
        { type: "cta", title: "¿Tu barrio está listo para una tienda inteligente?", button: "Quiero saber más" },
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
            { title: "Cómo el crédito justo cambió una tienda de barrio", tag: "Crédito", href: "/es/actualidad" },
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
      "El sistema operativo y financiero que acompaña a tu tienda en cada paso: operación, datos y crédito.",
    columns: [
      {
        title: "La franquicia",
        links: [
          { label: "El modelo de franquicia", href: "/es/modelo" },
          { label: "Tipos de franquicia", href: "/es/tipos" },
          { label: "Servicio de acompañamiento", href: "/es/acompanamiento" },
        ],
      },
      {
        title: "Cómo abrir tu tienda",
        links: [
          { label: "Perfil del franquiciado", href: "/es/perfil" },
          { label: "Cómo abrir tu tienda", href: "/es/como-abrir" },
          { label: "Acompañamiento en la apertura", href: "/es/apertura" },
          { label: "Preguntas frecuentes", href: "/es/preguntas" },
        ],
      },
      {
        title: "Líderes",
        links: [
          { label: "Nuestro grupo", href: "/es/grupo" },
          { label: "Cada día más cerca", href: "/es/cobertura" },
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
