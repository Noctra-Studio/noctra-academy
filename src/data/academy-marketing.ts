export type MarketingLocale = "es" | "en";

export interface MarketingNavItem {
  id: string;
  label: string;
}

export interface MarketingStat {
  value: string;
  label: string;
}

export interface MarketingAudience {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface MarketingMethodologyStep {
  step: string;
  title: string;
  description: string;
}

export interface MarketingMechanic {
  title: string;
  description: string;
}

export interface MarketingComparisonRow {
  before: string;
  after: string;
}

export interface MarketingTrack {
  title: string;
  status: string;
  description: string;
  focus: string;
}

export interface MarketingInterviewArea {
  title: string;
  description: string;
  points: string[];
}

export interface MarketingExtra {
  title: string;
  description: string;
}

export interface AcademyMarketingCopy {
  navigation: {
    invitationLabel: string;
    ctaLabel: string;
    items: MarketingNavItem[];
  };
  hero: {
    badge: string;
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    panelLabel: string;
    panelTitle: string;
    panelItems: string[];
    panelFootnote: string;
    progressSteps: string[];
  };
  stats: MarketingStat[];
  audiences: {
    eyebrow: string;
    title: string;
    description: string;
    items: MarketingAudience[];
  };
  methodology: {
    eyebrow: string;
    title: string;
    description: string;
    steps: MarketingMethodologyStep[];
    mechanicsTitle: string;
    mechanicsDescription: string;
    mechanicsComparison: MarketingComparisonRow[];
    repetitionTitle: string;
    repetitionDescription: string;
    repetitionBullets: string[];
    mechanics: MarketingMechanic[];
    examTitle: string;
    examDescription: string;
    examBullets: string[];
  };
  tracks: {
    eyebrow: string;
    title: string;
    description: string;
    items: MarketingTrack[];
  };
  interviews: {
    eyebrow: string;
    title: string;
    description: string;
    areas: MarketingInterviewArea[];
  };
  extras: {
    eyebrow: string;
    title: string;
    description: string;
    items: MarketingExtra[];
  };
  access: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    loginTitle: string;
    loginSubtitle: string;
  };
  loginPage: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
  };
  footer: {
    note: string;
    copyright: string;
  };
}

const es: AcademyMarketingCopy = {
  navigation: {
    invitationLabel: "Plataforma sin costo · acceso por invitacion",
    ctaLabel: "Iniciar sesion",
    items: [
      { id: "home", label: "Inicio" },
      { id: "methodology", label: "Metodologia" },
      { id: "tracks", label: "Rutas" },
      { id: "interviews", label: "Entrevistas" },
      { id: "access", label: "Acceso" },
    ],
  },
  hero: {
    badge: "✦ gratis · solo invitacion · progreso guardado",
    eyebrow: "La plataforma que de verdad te hace mejor",
    title: "Deja de ver tutoriales.\nEmpieza a demostrar\nque sabes hacerlo.",
    description:
      "Noctra Academy es una plataforma gratuita y privada donde aprendes IA, cloud, full stack y cybersecurity mediante rutas curadas, no videos infinitos. Cada modulo termina en un examen real. Tu XP, badges y progreso se guardan automaticamente, asi que cada sesion construye sobre la anterior.",
    primaryCta: "Explorar la metodologia",
    secondaryCta: "Solicitar acceso",
    panelLabel: "Como funciona tu progreso",
    panelTitle: "Cada sesion construye sobre la anterior.",
    panelItems: [
      "✓ El XP se gana solo con trabajo real: examenes, recursos y retos.",
      "✓ Aprueba un modulo con 85+ y el siguiente se desbloquea automaticamente.",
      "✓ Cada respuesta incorrecta te dice exactamente que revisar y por que.",
      "✓ Dos rutas: de cero a profesional, o profundidad para developers activos.",
    ],
    panelFootnote:
      "Tu XP, modulos completados, puntajes de examen y checkpoints desbloqueados se guardan en tu cuenta. Regresa manana y continua exactamente donde te quedaste. Sin reinicios. Sin repeticion.",
    progressSteps: ["Estudia", "Examen", "Desbloquea"],
  },
  stats: [
    { value: "4", label: "rutas activas" },
    { value: "85/100", label: "minimo para aprobar" },
    { value: "XP", label: "guardado por sesion" },
    { value: "Solo", label: "por invitacion" },
    { value: "19 modulos", label: "15 fases" },
  ],
  audiences: {
    eyebrow: "Dos puntos de entrada",
    title: "La plataforma debe adaptarse al punto de partida, no al reves.",
    description:
      "La mejor estructura para Noctra Academy es una metodologia por mastery loops: orientacion, recursos curados, practica, examen, remediacion y desbloqueo. Esa estructura funciona tanto para alguien que nunca ha programado como para quien ya desarrolla software y quiere entrar fuerte a IA o arquitectura.",
    items: [
      {
        eyebrow: "Track 01",
        title: "Foundation Track para personas no tecnicas",
        description:
          "Empieza con lenguaje tecnico, internet, logica, herramientas, terminal, web basica y pensamiento computacional antes de entrar a especializaciones.",
        bullets: [
          "Micro-victorias semanales para bajar ansiedad y construir momentum.",
          "Analogias claras, glosarios y ejercicios de comprension antes del codigo.",
          "Misiones practicas de baja friccion para validar que el concepto ya aterrizo.",
        ],
      },
      {
        eyebrow: "Track 02",
        title: "Acceleration Track para developers que quieren especializarse",
        description:
          "Agrupa rutas por dominio con evaluaciones mas exigentes, escenarios reales, benchmarks de entrevista y retos opcionales para profundizar.",
        bullets: [
          "RAGs, LLMs, agents, observability, cloud, backend, frontend, CSA y system design.",
          "Curacion de documentos, papers, articulos, YouTube y docs oficiales sin llenar de video-cursos eternos.",
          "Rutas por especialidad con entrevistas, practice tests y code challenges por cuenta propia.",
        ],
      },
    ],
  },
  methodology: {
    eyebrow: "Como funciona",
    title: "Aprendelo. Demuestralo. Desbloquea el siguiente nivel.",
    description:
      "La mayoria de las plataformas te dejan ver y olvidar. Noctra Academy te obliga a demostrar dominio antes de avanzar, y recuerda cada paso de tu progreso automaticamente.",
    steps: [
      {
        step: "01",
        title: "Te ubicamos, no te perdemos",
        description:
          "Un diagnostico corto te enruta al track y ritmo correctos. Sin perder tiempo en contenido que ya dominas.",
      },
      {
        step: "02",
        title: "Los mejores recursos, curados por habilidad",
        description:
          "Cada modulo te muestra solo los docs, articulos, videos y papers de mayor senal para una habilidad concreta. Sin catalogos inflados.",
      },
      {
        step: "03",
        title: "Un examen que de verdad te valida",
        description:
          "15 a 20 preguntas mezclando comprension, criterio y escenarios reales. Minimo 85/100 para avanzar. Cada error explica la brecha y te manda al recurso correcto.",
      },
      {
        step: "04",
        title: "Desbloquea el siguiente reto",
        description:
          "Apruebas, se abre el siguiente modulo. Tu XP se actualiza. Tu skill map refleja el nuevo conocimiento. Siempre sabes exactamente donde estas.",
      },
    ],
    mechanicsTitle: "Por que esta gamification es diferente",
    mechanicsDescription:
      "Aqui las rachas, el XP y los badges estan atados a evidencia real de aprendizaje, no solo a iniciar sesion. Los ganas completando recursos, aprobando examenes y cerrando brechas concretas. Una racha que no requiere estudio real es solo un rastreador de habitos. La nuestra exige ambas cosas.",
    mechanicsComparison: [
      {
        before: "❌ Rachas por iniciar sesion",
        after: "✓ Rachas por estudio real",
      },
      {
        before: "❌ Badges por mirar contenido",
        after: "✓ Badges por examenes de 85+",
      },
    ],
    repetitionTitle: "Spaced repetition que reabre lo importante",
    repetitionDescription:
      "Despues de estudiar un modulo, la plataforma reprograma preguntas de los conceptos cruciales para 24 horas, 72 horas, 7 dias y 21 dias despues. No son repeticiones al azar por relleno: mezclan recall programado con temas donde fallaste o respondiste con baja confianza.",
    repetitionBullets: [
      "Preguntas aleatorias, pero solo de temas ya vistos y realmente importantes.",
      "Se priorizan conceptos base, errores anteriores y skills que dependen de ese conocimiento.",
      "Cada respuesta refresca retencion, ajusta tu skill map y decide cuando volver a preguntarte.",
    ],
    mechanics: [
      {
        title: "Las rachas requieren estudio",
        description:
          "Una racha solo avanza cuando completas evidencia de estudio o apruebas una evaluacion en esa sesion.",
      },
      {
        title: "XP desde acciones reales",
        description:
          "Los puntos se acumulan por recursos completados, examenes aprobados y brechas cerradas, no por tiempo invertido.",
      },
      {
        title: "Badges validados por skill",
        description:
          "Cada badge corresponde a un modulo aprobado con 85+. Significa algo real en una entrevista.",
      },
      {
        title: "Tu skill graph",
        description:
          "Un mapa vivo te muestra fortalezas, huecos y que dominios estan listos para entrevista ahora mismo.",
      },
    ],
    examTitle: "Diseno de examen",
    examDescription:
      "Un examen que ensena, no solo evalua.",
    examBullets: [
      "15 a 20 preguntas por modulo. Mezcla de memoria, comprension y decisiones de criterio.",
      "Minimo 85/100 para desbloquear el siguiente checkpoint.",
      "Cada respuesta incorrecta: explicacion accionable + link exacto al recurso que debes revisar.",
      "Cada respuesta correcta: un resumen de refuerzo para fijar la retencion.",
      "Tus resultados se guardan en tu perfil y siguen visibles permanentemente en tu skill map.",
    ],
  },
  tracks: {
    eyebrow: "Mapa academico",
    title: "Rutas y especialidades que la plataforma debe cubrir.",
    description:
      "La home ahora enmarca la academia como un sistema de rutas con base comun, especializaciones y entrenamiento para entrevistas. Algunas ya viven en el producto actual y otras quedan planteadas como expansion natural.",
    items: [
      {
        title: "Foundations for Beginners",
        status: "Core",
        description:
          "Internet, herramientas, terminal, HTML/CSS, logica, Git y pensamiento computacional sin asumir experiencia previa.",
        focus: "Para perfiles cero-tecnicos",
      },
      {
        title: "Full Stack Development",
        status: "Core",
        description:
          "Frontend, backend, APIs, bases de datos, autenticacion, despliegues y producto end-to-end.",
        focus: "Web, frontend y backend",
      },
      {
        title: "AI Engineering",
        status: "Core",
        description:
          "LLMs, embeddings, prompt engineering, evals, RAGs, agents, MCP y despliegue responsable.",
        focus: "LLMs, RAGs y tooling",
      },
      {
        title: "Ingles para profesionistas IT",
        status: "Core",
        description:
          "Vocabulario tecnico, pull requests, reuniones, documentacion y entrevistas para trabajar con equipos internacionales.",
        focus: "Comunicacion tecnica global",
      },
      {
        title: "Cloud and DevOps",
        status: "Cohort",
        description:
          "Infraestructura moderna, CI/CD, contenedores, observability, reliability y costos.",
        focus: "Cloud, DevOps y CSA",
      },
      {
        title: "Cybersecurity",
        status: "Cohort",
        description:
          "Seguridad aplicada para builders: OWASP, hardening, IAM, threat modeling y respuesta.",
        focus: "AppSec, cloud y defensive thinking",
      },
      {
        title: "System Design",
        status: "Cohort",
        description:
          "Diseño de sistemas, tradeoffs, escalabilidad, colas, caching, consistency y resiliencia.",
        focus: "Arquitectura y toma de decisiones",
      },
      {
        title: "UI and UX",
        status: "Cohort",
        description:
          "Jerarquia visual, flows, handoff, accesibilidad, heuristicas y trabajo con producto.",
        focus: "Diseño con criterio de entrega",
      },
      {
        title: "Interview Preparation",
        status: "Always on",
        description:
          "Banco de preguntas, simulaciones, retos tecnicos y escenarios reales por especialidad.",
        focus: "Preparacion continua",
      },
    ],
  },
  interviews: {
    eyebrow: "Entrenamiento de entrevistas",
    title: "Cada especialidad necesita su propio terreno de practica.",
    description:
      "La seccion de entrevistas no debe ser generica. Cada dominio necesita preguntas frecuentes, marcos de respuesta, casos reales, pruebas de criterio y retos para desarrollar por cuenta propia.",
    areas: [
      {
        title: "Frontend y Full Stack",
        description:
          "Preguntas de arquitectura de UI, rendimiento, estado, accesibilidad, APIs y delivery.",
        points: [
          "Mock questions por seniority y stack.",
          "Take-home prompts con rubric.",
          "Code challenges para practicar fuera de plataforma.",
        ],
      },
      {
        title: "Backend, Cloud y DevOps",
        description:
          "Escenarios de incidentes, escalabilidad, pipelines, observabilidad, IaC y tradeoffs.",
        points: [
          "Runbooks y troubleshooting drills.",
          "Preguntas de system design por capas.",
          "Pruebas tecnicas tipo migration, reliability y deployment.",
        ],
      },
      {
        title: "Cybersecurity e IA",
        description:
          "Threat modeling, secure defaults, LLM risks, RAG quality, evals y gobierno tecnico.",
        points: [
          "Casos de abuso y mitigacion.",
          "Preguntas de criterio y no solo memoria.",
          "Mini laboratorios y checklists de validacion.",
        ],
      },
    ],
  },
  extras: {
    eyebrow: "Que agregaria para volverla realmente efectiva",
    title: "Cinco capas que convierten estudio en resultados.",
    description:
      "Mas alla de recursos y quizzes, estas piezas harian que Noctra Academy se sienta como una herramienta de crecimiento profesional serio.",
    items: [
      {
        title: "Adaptive review queue",
        description:
          "Un backlog de repaso que resurja conceptos donde el alumno fallo o tardo demasiado.",
      },
      {
        title: "Portfolio evidence",
        description:
          "Cada ruta deberia cerrar con entregables concretos que el alumno pueda mostrar en entrevistas.",
      },
      {
        title: "Reflection log",
        description:
          "Una bitacora corta para consolidar aprendizaje, detectar bloqueos y planear la siguiente sesion.",
      },
      {
        title: "Role-based readiness score",
        description:
          "Un indicador por rol objetivo para saber que tan listo esta alguien para aplicar a vacantes.",
      },
      {
        title: "Mentor notes y cohort signals",
        description:
          "Espacios para feedback curado, recomendaciones de siguiente paso y seguimiento por invitacion.",
      },
    ],
  },
  access: {
    eyebrow: "Acceso",
    title: "Gratis, privado y con enfoque de alta senal.",
    description:
      "Noctra Academy no busca ser otro catalogo abierto con miles de videos. Es un entorno curado donde el acceso se habilita por invitacion para mantener calidad, contexto y acompanamiento.",
    bullets: [
      "No hay registro publico ni formularios abiertos.",
      "Cada alumno entra con ruta, objetivo y expectativa clara.",
      "El acceso mantiene el contenido curado y la experiencia enfocada.",
    ],
    loginTitle: "Acceso para alumnos invitados",
    loginSubtitle: "Ingresa con tus credenciales para retomar tu ruta.",
  },
  loginPage: {
    eyebrow: "Invitacion requerida",
    title: "Tu academia privada para dominar tecnologia con criterio.",
    description:
      "Accede a rutas guiadas, recursos curados, examenes por modulo y entrenamiento de entrevistas sin registro abierto.",
    bullets: [
      "Sin costo y sin signup publico.",
      "Rutas para principiantes y para developers.",
      "Evaluacion rigurosa con feedback accionable.",
    ],
  },
  footer: {
    note: "Built by Noctra Studio for serious learners.",
    copyright: "Noctra Academy 2026. All rights reserved.",
  },
};

const en: AcademyMarketingCopy = {
  navigation: {
    invitationLabel: "Free platform · invitation only",
    ctaLabel: "Sign in",
    items: [
      { id: "home", label: "Home" },
      { id: "methodology", label: "Methodology" },
      { id: "tracks", label: "Tracks" },
      { id: "interviews", label: "Interviews" },
      { id: "access", label: "Access" },
    ],
  },
  hero: {
    badge: "The platform that actually makes you better",
    eyebrow: "The platform that actually makes you better",
    title: "Stop watching tutorials.\nStart proving you know it.",
    description:
      "Noctra Academy is a free, private platform where you learn AI, cloud, full stack and cybersecurity through curated tracks, not endless videos. Every module ends in a real exam. Your XP, badges and progress are saved automatically, so every session builds on the last.",
    primaryCta: "Explore the methodology",
    secondaryCta: "Request access",
    panelLabel: "How your progress works",
    panelTitle: "Every session builds on the last.",
    panelItems: [
      "✓ XP is earned only through real work — exams, resources, challenges.",
      "✓ Pass a module at 85+ and the next one unlocks automatically.",
      "✓ Every wrong answer shows you exactly what to review and why.",
      "✓ Two routes: from zero to professional, or depth for working devs.",
    ],
    panelFootnote:
      "Your XP, completed modules, exam scores and unlocked checkpoints are saved to your account. Come back tomorrow, pick up exactly where you left off. No resets. No repetition.",
    progressSteps: ["Study", "Exam", "Unlock"],
  },
  stats: [
    { value: "4", label: "live tracks" },
    { value: "85/100", label: "min. passing score" },
    { value: "XP", label: "saved per session" },
    { value: "Invite-only", label: "access" },
    { value: "19 modules", label: "15 phases" },
  ],
  audiences: {
    eyebrow: "Two entry points",
    title: "The platform should adapt to the learner, not the other way around.",
    description:
      "The best structure for Noctra Academy is a mastery-loop methodology: orientation, curated resources, practice, exam, remediation and unlock. That model works for someone who has never written code and for someone who already ships software but wants to push into AI or architecture.",
    items: [
      {
        eyebrow: "Track 01",
        title: "Foundation Track for non-technical learners",
        description:
          "Start with technical language, internet basics, logic, tools, terminal, web fundamentals and computational thinking before entering specializations.",
        bullets: [
          "Weekly micro-wins to lower anxiety and build momentum.",
          "Clear analogies, glossaries and comprehension exercises before code.",
          "Low-friction practice missions to validate that the concept really landed.",
        ],
      },
      {
        eyebrow: "Track 02",
        title: "Acceleration Track for developers pursuing depth",
        description:
          "Group paths by domain with tougher assessments, real-world scenarios, interview benchmarks and optional deeper challenges.",
        bullets: [
          "RAGs, LLMs, agents, observability, cloud, backend, frontend, CSA and system design.",
          "A strong curation layer of docs, papers, articles, YouTube and official references instead of endless courses.",
          "Domain-specific interview prep, practice tests and self-directed coding challenges.",
        ],
      },
    ],
  },
  methodology: {
    eyebrow: "How it works",
    title: "Learn it. Prove it. Unlock the next level.",
    description:
      "Most platforms let you watch and forget. Noctra Academy makes you prove mastery before moving on — and remembers every step of your progress automatically.",
    steps: [
      {
        step: "01",
        title: "You get placed, not lost",
        description:
          "A short diagnostic routes you to the right track and pace. No wasted time on content you already know.",
      },
      {
        step: "02",
        title: "The best resources, curated per skill",
        description:
          "Each module surfaces only the highest-signal docs, articles, videos and papers for one concrete skill. No bloated catalogs.",
      },
      {
        step: "03",
        title: "An exam that actually validates you",
        description:
          "15–20 questions mixing comprehension, judgment and real scenarios. Minimum 85/100 to advance. Every wrong answer explains the gap and links back to the resource.",
      },
      {
        step: "04",
        title: "Unlock the next challenge",
        description:
          "Pass → the next module opens. Your XP updates. Your skill map reflects the new knowledge. You always know exactly where you stand.",
      },
    ],
    mechanicsTitle: "Why this gamification is different",
    mechanicsDescription:
      "Streaks, XP and badges here are tied to real evidence of learning — not just login activity. You earn them by completing resources, passing exams and closing specific knowledge gaps. A streak that doesn't require actual study is just a habit tracker. Ours requires both.",
    mechanicsComparison: [
      {
        before: "❌ Streaks for logging in",
        after: "✓ Streaks for actual study",
      },
      {
        before: "❌ Badges for watching",
        after: "✓ Badges for 85+ exams",
      },
    ],
    repetitionTitle: "Spaced repetition that brings back what matters",
    repetitionDescription:
      "After you study a module, the platform schedules key questions to return 24 hours, 72 hours, 7 days and 21 days later. These are not filler prompts: they combine programmed recall with topics you missed or answered with low confidence.",
    repetitionBullets: [
      "Random questions, but only from topics you already studied and truly need to retain.",
      "The system prioritizes core concepts, previous mistakes and skills other modules depend on.",
      "Each answer refreshes retention, updates your skill map and helps decide when that concept should return.",
    ],
    mechanics: [
      {
        title: "Streaks require study",
        description:
          "A streak only advances when you complete study evidence or pass an assessment that session.",
      },
      {
        title: "XP from real actions",
        description:
          "Points accumulate from resource completions, passed exams and closed gaps — not time spent.",
      },
      {
        title: "Skill-validated badges",
        description:
          "Each badge maps to a specific module passed at 85+. They mean something in an interview.",
      },
      {
        title: "Your skill graph",
        description:
          "A live visual map shows strengths, gaps and which domains are interview-ready right now.",
      },
    ],
    examTitle: "Exam design",
    examDescription:
      "An exam that teaches, not just tests.",
    examBullets: [
      "15–20 questions per module. Mix of recall, comprehension and judgment calls.",
      "Minimum 85/100 to unlock the next checkpoint.",
      "Every incorrect answer: an actionable explanation + link to the exact resource to revisit.",
      "Every correct answer: a reinforcing summary to cement retention.",
      "Your results are saved to your profile, permanently visible in your skill map.",
    ],
  },
  tracks: {
    eyebrow: "Academic map",
    title: "Tracks and specializations the platform should cover.",
    description:
      "The new landing page frames the academy as a route system with a common base, specializations and interview training. Some of these are already represented in the current product and others are positioned as the natural roadmap.",
    items: [
      {
        title: "Foundations for Beginners",
        status: "Core",
        description:
          "Internet, tools, terminal, HTML/CSS, logic, Git and computational thinking without assuming prior experience.",
        focus: "For truly non-technical profiles",
      },
      {
        title: "Full Stack Development",
        status: "Core",
        description:
          "Frontend, backend, APIs, databases, authentication, deployments and end-to-end product work.",
        focus: "Web, frontend and backend",
      },
      {
        title: "AI Engineering",
        status: "Core",
        description:
          "LLMs, embeddings, prompt engineering, evals, RAGs, agents, MCP and responsible delivery.",
        focus: "LLMs, RAGs and tooling",
      },
      {
        title: "English for IT Professionals",
        status: "Core",
        description:
          "Technical vocabulary, pull requests, meetings, documentation and interviews for working with international teams.",
        focus: "Global technical communication",
      },
      {
        title: "Cloud and DevOps",
        status: "Cohort",
        description:
          "Modern infrastructure, CI/CD, containers, observability, reliability and cost awareness.",
        focus: "Cloud, DevOps and CSA",
      },
      {
        title: "Cybersecurity",
        status: "Cohort",
        description:
          "Applied security for builders: OWASP, hardening, IAM, threat modeling and response.",
        focus: "AppSec, cloud and defensive thinking",
      },
      {
        title: "System Design",
        status: "Cohort",
        description:
          "Systems thinking, tradeoffs, scale, queues, caching, consistency and resilience.",
        focus: "Architecture and decision making",
      },
      {
        title: "UI and UX",
        status: "Cohort",
        description:
          "Visual hierarchy, flows, handoff, accessibility, heuristics and product collaboration.",
        focus: "Design with delivery awareness",
      },
      {
        title: "Interview Preparation",
        status: "Always on",
        description:
          "Question banks, simulations, technical drills and realistic scenarios per specialty.",
        focus: "Continuous readiness",
      },
    ],
  },
  interviews: {
    eyebrow: "Interview training",
    title: "Each specialty needs its own practice ground.",
    description:
      "The interview section should never be generic. Each domain needs frequent questions, response frameworks, realistic cases, judgment tests and self-directed challenges.",
    areas: [
      {
        title: "Frontend and Full Stack",
        description:
          "Questions around UI architecture, performance, state, accessibility, APIs and delivery.",
        points: [
          "Mock questions by seniority and stack.",
          "Take-home prompts with rubrics.",
          "Code challenges to practice outside the platform.",
        ],
      },
      {
        title: "Backend, Cloud and DevOps",
        description:
          "Incident scenarios, scalability, pipelines, observability, IaC and tradeoff discussions.",
        points: [
          "Runbooks and troubleshooting drills.",
          "Layered system design prompts.",
          "Technical exercises around migrations, reliability and deployments.",
        ],
      },
      {
        title: "Cybersecurity and AI",
        description:
          "Threat modeling, secure defaults, LLM risks, RAG quality, evals and technical governance.",
        points: [
          "Abuse cases and mitigation prompts.",
          "Questions that test judgment, not just memorization.",
          "Mini labs and validation checklists.",
        ],
      },
    ],
  },
  extras: {
    eyebrow: "What else I would add",
    title: "Five layers that turn study into real outcomes.",
    description:
      "Beyond resources and quizzes, these additions would make Noctra Academy feel like a serious professional growth tool.",
    items: [
      {
        title: "Adaptive review queue",
        description:
          "A smart review backlog that resurfaces concepts the learner missed or needed too long to answer.",
      },
      {
        title: "Portfolio evidence",
        description:
          "Each route should end with concrete artifacts that the learner can show in interviews.",
      },
      {
        title: "Reflection log",
        description:
          "A short journal to consolidate learning, detect friction and plan the next focused session.",
      },
      {
        title: "Role-based readiness score",
        description:
          "A score per target role to show how ready someone is to apply for real jobs.",
      },
      {
        title: "Mentor notes and cohort signals",
        description:
          "Spaces for curated feedback, next-step recommendations and invitation-based follow-up.",
      },
    ],
  },
  access: {
    eyebrow: "Access",
    title: "Free, private and intentionally high-signal.",
    description:
      "Noctra Academy is not meant to be another open catalog with thousands of videos. It is a curated environment where access is granted by invitation to preserve quality, context and guidance.",
    bullets: [
      "There is no public signup or open registration form.",
      "Each learner enters with a route, a goal and a clear expectation.",
      "Invitation-based access keeps the content curated and the experience focused.",
    ],
    loginTitle: "Access for invited learners",
    loginSubtitle: "Use your credentials to continue your learning route.",
  },
  loginPage: {
    eyebrow: "Invitation required",
    title: "Your private academy for learning technology with depth.",
    description:
      "Access guided routes, curated resources, module exams and interview training without any open signup flow.",
    bullets: [
      "Free to use and not publicly open.",
      "Tracks for beginners and working developers.",
      "Rigorous validation with actionable feedback.",
    ],
  },
  footer: {
    note: "Built by Noctra Studio for serious learners.",
    copyright: "Noctra Academy 2026. All rights reserved.",
  },
};

export function getAcademyMarketingCopy(locale: string): AcademyMarketingCopy {
  return locale === "en" ? en : es;
}
