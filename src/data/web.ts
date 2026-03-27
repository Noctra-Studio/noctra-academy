import { LearningPath } from "./types";

export const webPath: LearningPath = {
  id: 'web',
  emoji: '🌐',
  title: 'Desarrollo Web Full-Stack',
  subtitle: 'De cero a arquitecto de aplicaciones modernas',
  color: '#10b981',
  description: 'Domina las tecnologías que mueven el internet moderno, desde la estructura hasta el despliegue.',
  totalWeeks: 72,
  targetAudience: 'Principiantes y entusiastas del diseño/producto que quieren construir sus propias ideas.',
  phases: [
    {
      id: 'p0',
      number: '0',
      title: 'Fundamentos del Universo Web',
      subtitle: 'Cómo funciona la magia detrás de la pantalla',
      weeks: '3',
      accent: '#3b82f6',
      emoji: '🔌',
      tagline: 'No puedes construir una casa sin entender el terreno.',
      salary: null,
      freelance: null,
      description: 'Entiende HTTP, DNS, Navegadores y la arquitectura cliente-servidor.',
      paths: ['web'],
      difficulty: 'beginner',
      modules: [
        {
          id: 'm0-1',
          title: 'Arquitectura de Internet',
          weeks: '1',
          overview: 'Protocolos y el viaje de un paquete de datos.',
          topics: [
            {
              id: 't0-1-1',
              title: '¿Qué pasa cuando escribes google.com?',
              explanation: 'El navegador es como tu puerta de entrada. Cuando escribes una dirección, el browser hace una petición (request) a un servidor, que le responde con los archivos necesarios para mostrar la página.',
              analogy: 'Es como pedir una pizza por teléfono: tú llamas (haces el request), el restaurante prepara la pizza (el servidor procesa) y te la lleva a tu casa (el response).',
              difficulty: 'beginner',
              miniproject: 'Dibuja el flujo de una petición a Google en Excalidraw.',
              resources: [
                { type: 'video', label: 'Cómo funciona el internet — 5 min', url: 'https://www.youtube.com/watch?v=7_LPdttKXPc', free: true, language: 'es' }
              ]
            },
            {
              id: 't0-1-2',
              title: 'Dominios, DNS y Hosting',
              explanation: 'El dominio es tu dirección (google.com). El DNS es la sección amarilla que traduce ese nombre a una dirección IP. El hosting es el terreno donde vive tu casa.',
              analogy: 'El dominio es tu nombre, el DNS es como te buscan en la agenda, y el hosting es tu dirección física.',
              difficulty: 'beginner',
              miniproject: 'Busca el WHOIS de un dominio local.',
              resources: [
                { type: 'article', label: 'Dominio vs Hosting', url: 'https://www.hostinger.es/tutoriales/que-es-un-dominio', free: true, language: 'es' }
              ]
            }
          ]
        },
        {
          id: 'm0-2',
          title: 'SEO: Cómo te encuentran en Google',
          weeks: '2',
          overview: 'SEO (Search Engine Optimization) es el arte de aparecer en Google.',
          topics: [
            {
              id: 't0-2-1',
              title: 'Cómo funciona Google',
              explanation: 'Google tiene robots (crawlers) que visitan sitios web, leen su contenido y lo indexan.',
              analogy: 'Google es como una biblioteca gigante. Los crawlers son los bibliotecarios que catalogan cada libro.',
              difficulty: 'beginner',
              miniproject: 'Analiza el primer resultado orgánico de una búsqueda local.',
              resources: [
                { type: 'video', label: 'Cómo funciona Google Search', url: 'https://www.youtube.com/watch?v=0eKVizvYSUQ', free: true, language: 'es' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'p1',
      number: '1',
      title: 'Tus primeras herramientas',
      subtitle: 'HTML, CSS y el browser como aula',
      weeks: '7',
      accent: '#4ade80',
      emoji: '🛠️',
      tagline: 'El código no es difícil — es un idioma nuevo',
      salary: null,
      freelance: '🎯 Freelance: Landing pages simples',
      description: 'HTML y CSS son los bloques de construcción de todo sitio web.',
      paths: ['web'],
      difficulty: 'beginner',
      modules: [
        {
          id: 'm1-1',
          title: 'HTML: la estructura de todo',
          weeks: '2',
          overview: 'HTML es el esqueleto de cualquier página web.',
          topics: [
            {
              id: 't1-1-1',
              title: 'Tu primera página HTML',
              explanation: 'HTML usa etiquetas para decirle al browser qué es cada elemento.',
              difficulty: 'beginner',
              miniproject: 'Crea tu página de presentación personal.',
              resources: [
                { type: 'course', label: 'HTML desde cero — FreeCodeCamp', url: 'https://www.freecodecamp.org/espanol/learn/2022/responsive-web-design/', free: true, language: 'es' }
              ]
            }
          ]
        },
        {
          id: 'm1-2',
          title: 'CSS: hacer que se vea bien',
          weeks: '3',
          overview: 'CSS es el lenguaje que controla cómo se ve tu página.',
          topics: [
            {
              id: 't1-2-1',
              title: 'Flexbox y Grid',
              explanation: 'Herramientas modernas para organizar elementos en pantalla.',
              difficulty: 'beginner',
              miniproject: 'Recrea un layout de una homepage famosa.',
              resources: [
                { type: 'tool', label: 'Flexbox Froggy', url: 'https://flexboxfroggy.com/#es', free: true, language: 'both' }
              ]
            }
          ]
        },
        {
          id: 'm1-3',
          title: 'Publicar tu sitio',
          weeks: '2',
          overview: 'Aprende a subir tu código a internet.',
          topics: [
            {
              id: 't1-3-1',
              title: 'Vercel y GitHub',
              explanation: 'Sube tu código a GitHub y despliega en Vercel gratis.',
              difficulty: 'beginner',
              miniproject: 'Despliega tu portafolio personal.',
              resources: [
                { type: 'video', label: 'Desplegar en Vercel', url: 'https://www.youtube.com/watch?v=SnrEEW1uTlU', free: true, language: 'es' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'p2',
      number: '2',
      title: 'No-Code y sitios profesionales',
      subtitle: 'Herramientas para construir rápido y bien',
      weeks: '8',
      accent: '#a855f7',
      emoji: '⚡',
      tagline: 'Cobra tu primer proyecto esta fase',
      salary: null,
      freelance: '🎯 Freelance: $8,000–$18,000 MXN',
      description: 'Las herramientas no-code te permiten construir sitios profesionales visualmente.',
      paths: ['web'],
      difficulty: 'beginner',
      modules: [
        {
          id: 'm2-1',
          title: 'Webflow',
          weeks: '3',
          overview: 'Herramienta no-code de estándar profesional.',
          topics: [
            {
              id: 't2-1-1',
              title: 'CMS en Webflow',
              explanation: 'Crea sitios dinámicos sin base de datos.',
              difficulty: 'beginner',
              miniproject: 'Crea un blog con CMS.',
              resources: [
                { type: 'video', label: 'Webflow University', url: 'https://university.webflow.com', free: true, language: 'en' }
              ]
            }
          ]
        },
        {
          id: 'm2-2',
          title: 'Framer',
          weeks: '2',
          overview: 'El favorito de los diseñadores por sus animaciones.',
          topics: [
            {
              id: 't2-2-1',
              title: 'Animaciones en Framer',
              explanation: 'Haz sitios que sorprendan visualmente.',
              difficulty: 'beginner',
              miniproject: 'Recrea una landing de alto impacto.',
              resources: [
                { type: 'course', label: 'Framer Academy', url: 'https://www.framer.com/learn/', free: true, language: 'en' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'p3',
      number: '3',
      title: 'JavaScript — Dale vida a tu sitio',
      subtitle: 'El lenguaje que hace todo interactivo',
      weeks: '10',
      accent: '#fbbf24',
      emoji: '✨',
      tagline: 'Aquí empieza la programación real',
      salary: '💰 $12,000–$20,000 MXN/mes',
      freelance: '🎯 Freelance: $15,000–$35,000 MXN',
      description: 'JavaScript es el único lenguaje de programación que corre en el browser.',
      paths: ['web'],
      difficulty: 'beginner',
      modules: [
        {
          id: 'm3-1',
          title: 'Fundamentos JS',
          weeks: '4',
          overview: 'Variables, funciones y el DOM.',
          topics: [
            {
              id: 't3-1-1',
              title: 'Manipulación del DOM',
              explanation: 'Cambia el contenido de tu página con código.',
              difficulty: 'beginner',
              miniproject: 'Crea un conversor de divisas.',
              resources: [
                { type: 'video', label: 'DOM en 15 min', url: 'https://www.youtube.com/watch?v=FIORjGvT0kk', free: true, language: 'es' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'p4',
      number: '4',
      title: 'Full Stack Development',
      subtitle: 'Frontend + Backend + Base de datos',
      weeks: '16',
      accent: '#60a5fa',
      emoji: '🏗️',
      tagline: 'Construye aplicaciones completas',
      salary: '💰 $20,000–$40,000 MXN/mes',
      freelance: '🎯 Freelance: $30,000–$80,000 MXN',
      description: 'Domina React, Node.js y Bases de Datos.',
      paths: ['web'],
      difficulty: 'intermediate',
      modules: [
        {
          id: 'm4-1',
          title: 'React',
          weeks: '5',
          overview: 'La librería más popular para interfaces.',
          topics: [
            {
              id: 't4-1-1',
              title: 'Hooks y Estado',
              explanation: 'Maneja datos dinámicos en React.',
              difficulty: 'intermediate',
              miniproject: 'Crea una app de tareas persistente.',
              resources: [
                { type: 'course', label: 'React docs', url: 'https://es.react.dev', free: true, language: 'es' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'p5',
      number: '5',
      title: 'DevOps',
      subtitle: 'Del código a producción',
      weeks: '12',
      accent: '#34d399',
      emoji: '🚀',
      tagline: 'Tu código merece vivir en el mundo real',
      salary: '💰 $30,000–$60,000 MXN/mes',
      freelance: '🎯 Mantenimiento recurrente',
      description: 'Docker, Linux y Despliegue Continuo.',
      paths: ['web'],
      difficulty: 'advanced',
      modules: [
        {
          id: 'm5-1',
          title: 'Linux y Docker',
          weeks: '5',
          overview: 'Controla servidores y contenedores.',
          topics: [
            {
              id: 't5-1-1',
              title: 'Dockerizing apps',
              explanation: 'Empaqueta tu app para que corra en cualquier lugar.',
              difficulty: 'advanced',
              miniproject: 'Dockeriza tu proyecto fullstack.',
              resources: [
                { type: 'video', label: 'Docker desde cero', url: 'https://www.youtube.com/watch?v=CV_Uf3Dq-EU', free: true, language: 'es' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'p6',
      number: '6',
      title: 'Ciberseguridad',
      subtitle: 'Protege lo que construyes',
      weeks: '8',
      accent: '#f87171',
      emoji: '🔐',
      tagline: 'Seguridad desde el diseño',
      salary: '💰 $35,000–$70,000 MXN/mes',
      freelance: '🎯 Auditorías de seguridad',
      description: 'Hacking ético y seguridad web.',
      paths: ['web'],
      difficulty: 'advanced',
      modules: [
        {
          id: 'm6-1',
          title: 'OWASP Top 10',
          weeks: '4',
          overview: 'Los ataques más comunes y cómo defenderse.',
          topics: [
            {
              id: 't6-1-1',
              title: 'XSS y SQL Injection',
              explanation: 'Protege tus formularios y bases de datos.',
              difficulty: 'advanced',
              miniproject: 'Audita una app de prueba.',
              resources: [
                { type: 'tool', label: 'TryHackMe', url: 'https://tryhackme.com', free: true, language: 'en' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'p7',
      number: '7',
      title: 'Tu carrera profesional',
      subtitle: 'Consigue clientes o trabajo',
      weeks: '8',
      accent: '#818cf8',
      emoji: '💼',
      tagline: 'El código era el medio — esto es el fin',
      salary: null,
      freelance: '🎯 Tú decides tu precio',
      description: 'Portafolio, LinkedIn y entrevistas.',
      paths: ['web'],
      difficulty: 'beginner',
      modules: [
        {
          id: 'm7-1',
          title: 'Marca Personal',
          weeks: '3',
          overview: 'Destaca en el mercado laboral.',
          topics: [
            {
              id: 't7-1-1',
              title: 'Optimización de LinkedIn',
              explanation: 'Atrae reclutadores con un perfil técnico optimizado.',
              difficulty: 'beginner',
              miniproject: 'Crea tu perfil profesional.',
              resources: [
                { type: 'video', label: 'LinkedIn para devs', url: 'https://www.youtube.com/watch?v=SG5Sb5WTV_g', free: true, language: 'es' }
              ]
            }
          ]
        }
      ]
    }
  ]
};
