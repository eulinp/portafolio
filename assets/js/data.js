// =============================================================
//  PORTFOLIO DATA — data.js
//  ► Edita SOLO este archivo para actualizar todo el contenido
//  ► No necesitas tocar index.html ni app.js para cambios de texto
// =============================================================

const PORTFOLIO_DATA = {

  // ── PERFIL ──────────────────────────────────────────────────
  profile: {
    name:      "Eulin Palma Reyes",
    initials:  "EP",
    role:      "Desarrollador de Software & Especialista RPA",
    tagline:   "Arquitectura · Automatización · Inteligencia Artificial",
    photo:     'assets/img/photo.jpg',          // → Reemplazar con: "assets/img/photo.jpg"
    email:     null,
    phone:     null,
    linkedin:  'https://www.linkedin.com/in/eulin-palma-reyes/',          // → Reemplazar con URL real de LinkedIn
    github:    null,          // → Reemplazar con URL real de GitHub
    location:  "Venezuela",
    cvUrl:     null,          // → Reemplazar con: "assets/cv.pdf" para activar botón de descarga
  },

  // ── ABOUT ────────────────────────────────────────────────────
  about: {
    headline: "Construyo soluciones que transforman negocios.",
    paragraphs: [
      "A lo largo de mi trayectoria desarrollando software para sectores financieros, industriales y de servicios, he aprendido algo fundamental: mi compromiso no se limita a usar una tecnología específica o a seguir reglas inflexibles. Mi verdadero objetivo es encontrar la solución óptima a problemáticas complejas mediante un análisis profundo, estratégico y técnico.",
      "Ya sea liderando el desarrollo de un core bancario, creando plataformas web escalables o transformando flujos de trabajo con automatización de procesos (RPA), mi enfoque siempre está en la eficiencia operativa. Hoy, estos años de experiencia consolidada se potencian de manera exponencial al trabajar en conjunto con la Inteligencia Artificial.",
    ],
    stats: [
      { value: "7+",  label: "Años de experiencia" },
      { value: "30+", label: "Proyectos entregados" },
    ],
  },

  // ── VALUE PROPOSITIONS ───────────────────────────────────────
  // Enfocado en resultados y arquitectura, NO en lenguajes específicos
  valueProps: [
    {
      icon: "◈",
      title: "Arquitectura que escala",
      description: "Diseño sistemas pensados para crecer. No solo escribo código que funciona hoy — construyo bases que soporten el volumen, la complejidad y los cambios de mañana sin refactorizaciones costosas.",
    },
    {
      icon: "◎",
      title: "Automatización inteligente",
      description: "Transformo procesos repetitivos y costosos en flujos automatizados eficientes. Con RPA e IA, operaciones que tardaban horas se ejecutan en minutos con cero errores humanos y trazabilidad total.",
    },
    {
      icon: "◐",
      title: "Adaptabilidad con IA",
      description: "Más que dominar un lenguaje, domino la arquitectura de soluciones. Con IA como amplificador, me adapto a cualquier stack tecnológico que el proyecto requiera, entregando calidad sin importar el contexto.",
    },
    {
      icon: "◉",
      title: "Liderazgo técnico",
      description: "He coordinado equipos, definido arquitecturas e implementado integraciones complejas. Traduzco las necesidades del negocio en especificaciones técnicas claras, ejecutables y medibles.",
    },
  ],

  // ── PROYECTOS ────────────────────────────────────────────────
  projects: [
    {
      id: 1,
      title: "Core Bancario — PIVCA",
      description: "Desarrollo desde cero del sistema para una promotora de inversiones. Lideré el frontend y actué como analista funcional, creando módulos de amortización y un sistema de originación de préstamos adaptado al contexto económico venezolano.",
      tags: ["Laravel", "Vue.js", "MySQL", "RPA"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=800&h=480&q=80",
      sector: "Financiero",
      url: null,
    },
    {
      id: 2,
      title: "Automatización RPA — Plumrose",
      description: "Diseño y ejecución de una automatización integral del proceso de cobranzas para Plumrose Latinoamericana. Aumentó la eficiencia operativa y minimizó errores en un proceso crítico de la cadena de pagos.",
      tags: ["RPA", "Python", "Automatización", "Bots"],
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?fit=crop&w=800&h=480&q=80",
      sector: "Industrial",
      url: null,
    },
    {
      id: 3,
      title: "Bots Sector Salud & Seguros",
      description: "Desarrollo de bots especializados en RPA para el sector salud y seguros, enfocados en acelerar procesos administrativos, conciliaciones automáticas y mejorar los tiempos de respuesta al cliente.",
      tags: ["RPA", "Bots", "UiPath", "Python"],
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?fit=crop&w=800&h=480&q=80",
      sector: "Salud",
      url: null,
    },
    {
      id: 4,
      title: "Sigespro & Megagen",
      description: "Plataforma de gestión municipal y recaudación de impuestos (Sigespro). Prototipo web con catálogo de productos, sistema de pedidos y mapa interactivo para empresa de implantes dentales (Megagen).",
      tags: ["Laravel", "Vue.js", "Google Maps", "E-commerce"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=800&h=480&q=80",
      sector: "Gestión",
      url: null,
    },
  ],

  // ── EXPERIENCIA ──────────────────────────────────────────────
  experience: [
    {
      role:        "Analista Programador",
      company:     "Rebbit Group",
      period:      "Abril 2025 — Actualidad",
      description: "Aplicando experiencia en automatización, análisis y desarrollo robusto para crear soluciones innovadoras adaptadas a las necesidades empresariales actuales, con fuerte énfasis en integración de IA.",
    },
    {
      role:        "Desarrollador de Software — Liderazgo Técnico",
      company:     "Lola Solutions",
      period:      "Febrero 2022 — Abril 2025",
      description: "Liderazgo técnico en aplicaciones web financieras con Laravel. Coordiné equipos, definí arquitecturas e implementé integraciones complejas vía APIs, incluyendo sistemas de referidos (MLM) y lógicas de compensación.",
    },
    {
      role:        "Desarrollador Full Stack",
      company:     "Valdusoft",
      period:      "Junio 2021 — Diciembre 2021",
      description: "Desarrollo y mantenimiento de plataformas versátiles, consolidando bases en el ciclo completo del desarrollo de software de extremo a extremo.",
    },
  ],

  // ── TECH STACK ───────────────────────────────────────────────
  // Mostrado como cloud de tags, NO como barras de progreso
  techStack: [
    "Python", "Laravel", "Node.js", "Vue.js",
    "MySQL", "PostgreSQL", "MongoDB", "RPA / IBM RPA / Automation Anywhere",
    "REST APIs", "Arquitectura MVC", "Docker", "Git",
    "IA / LLM Integration", "Análisis Funcional",
  ],

};
