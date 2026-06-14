const content = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Cloud Engineer & Cloud Architect",
      title: "I design secure, automated cloud platforms that teams can actually operate.",
      lead:
        "Cloud Engineer & Architect based in Madrid, focused on Google Cloud, Azure, Terraform, CI/CD, data platforms, APIs and AI infrastructure with clear governance.",
      ctaPrimary: "Contact me",
      ctaSecondary: "View GitHub",
    },
    profile: {
      location: "Madrid, Spain",
      languages: "Spanish native · English B2/C1 · learning German",
      currentRole: "Current role",
      currentRoleValue: "Deloitte · Cloud Engineer & Architect",
      studying: "Studying",
      studyGerman: "German",
      studyAzure104: "Microsoft Azure AZ-104",
      studyAzure205: "Microsoft Azure AZ-205",
    },
    theme: {
      light: "Light",
      dark: "Dark",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    proof: {
      cloud: "Data, BigQuery, Dataform, Dataflow",
      azure: "API Management, Entra ID, AI hubs",
      devops: "Terraform, GitHub Actions, Docker",
    },
    about: {
      eyebrow: "About",
      title: "Cloud work with engineering discipline and client clarity.",
      p1:
        "I work across cloud architecture, infrastructure automation and backend delivery, mainly with Google Cloud, Azure, Terraform, GitHub, Python and API development.",
      p2:
        "My focus is building highly available, secure and traceable architectures where infrastructure changes are controlled through IaC and CI/CD instead of manual drift.",
      p3:
        "I also bring client-facing experience: translating requirements into technical plans, documenting decisions and using AI as an accelerator without outsourcing essential engineering judgement.",
    },
    skills: {
      eyebrow: "Capabilities",
      title: "The stack I use to ship cloud systems.",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects that show the architecture behind the outcome.",
      note:
        "Each case is framed around the problem, the infrastructure built and the hardest technical decision.",
      challenge: "Challenge",
      impact: "Impact",
    },
    experience: {
      eyebrow: "Experience",
      title: "Recent cloud consulting and data platform work.",
    },
    education: {
      eyebrow: "Education & certifications",
      title: "Cloud foundations backed by business context.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk about cloud platforms, automation and AI infrastructure.",
    },
    skillGroups: [
      {
        title: "Cloud architecture",
        text: "Designing secure and maintainable platforms across Google Cloud and Azure.",
        items: ["Google Cloud", "Azure", "Networking", "Security", "High availability"],
      },
      {
        title: "Infrastructure delivery",
        text: "Keeping infrastructure controlled, repeatable and auditable.",
        items: ["Terraform", "IaC", "GitHub Actions", "CI/CD", "Docker"],
      },
      {
        title: "Data & AI platforms",
        text: "Building cloud foundations for analytics, AI usage tracking and operational insight.",
        items: ["BigQuery", "Dataform", "Dataflow", "LookML", "AI hubs"],
      },
      {
        title: "Backend & collaboration",
        text: "Connecting cloud systems with APIs, documentation and client-facing project clarity.",
        items: ["Python", "REST APIs", "Auth", "Confluence", "Client communication"],
      },
    ],
    projectsData: [
      {
        meta: "Real-time infrastructure · Google Cloud",
        title: "Emergency Support App",
        description:
          "A real-time cloud project for emergency assistance, built on Google Cloud with Terraform, Python, BigQuery and Docker.",
        challenge: "The hardest part was working with Google Dataflow while still early in my cloud journey.",
        impact:
          "Built a functional cloud infrastructure after only two months of cloud experience, proving strong learning speed and ownership.",
        tags: ["Terraform", "Python", "BigQuery", "Dataflow", "Docker"],
        links: [
          {
            label: "LinkedIn demo",
            url: "https://www.linkedin.com/posts/valentin-vercher-gonzalez-518779200_gcp-streamlit-dataflow-activity-7298708485922299904-sdVh?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADNfCqQB0ihOESfgW4IXQebTzQL877FYBoE",
          },
          { label: "Repository", url: "https://github.com/Valenvgon/Dataproject_2/tree/main" },
        ],
      },
      {
        meta: "AI project · Cloud infrastructure",
        title: "Optimal Carrier Prediction for Ecommerce",
        description:
          "An AI solution trained with real company data to recommend the best transport provider depending on package, origin and destination.",
        challenge:
          "I owned the infrastructure and Kubernetes configuration while the model work was handled separately.",
        impact:
          "Delivered a project with practical value for Onestic and a realistic path to operational use.",
        tags: ["Terraform", "Kubernetes", "Python", "LangChain", "Streamlit", "Docker"],
        links: [
          { label: "Video demo", url: "https://www.youtube.com/watch?v=CvT586ZdWs8" },
          { label: "Repository", url: "https://github.com/JMontoliu/ONESTIC-PROJECT" },
        ],
      },
      {
        meta: "Personal product · Full-stack",
        title: "Clinic Management Platform for Physiotherapy",
        description:
          "A personal product concept to manage patient records, appointments, therapist schedules, vacations and clinic operations.",
        challenge:
          "The most ambitious part was an AI agent connected to Telegram to create patients and support bookings.",
        impact:
          "The project stayed paused before production, but it demonstrates product thinking, autonomy and end-to-end system design.",
        tags: ["React", "TypeScript", "Python", "Docker", "Databases", "AI agent"],
        links: [],
      },
    ],
    experienceData: [
      {
        period: "Sep 2025 · Present",
        role: "Cloud Engineer and Architect",
        company: "Deloitte · Madrid",
        text:
          "Client communication, project coordination, code management and cloud architecture delivery with IaC and CI/CD across dev, test and production environments. Built Azure infrastructure for an AI hub with cost and usage traceability across departments.",
        tags: ["Azure API Management", "Python", "REST APIs", "Entra ID", "Environment management"],
      },
      {
        period: "Mar 2025 · Aug 2025",
        role: "Cloud Engineer",
        company: "Devoteam · Madrid",
        text:
          "Designed and implemented a Medallion data architecture in Google Cloud using BigQuery and Dataform, improving quality, traceability and reuse of analytical data.",
        tags: ["Google Cloud", "BigQuery", "Dataform", "LookML"],
      },
    ],
    credentialsData: [
      ["HashiCorp Certified: Terraform Associate (003)", "HashiCorp", "Jan 2026"],
      ["Dynatrace Partner Sales Certification", "Dynatrace", "Oct 2025"],
      ["Google Cloud Data Practitioner", "Google", "May 2025"],
      ["Master in Big Data and Cloud", "EDEM", "Sep 2024 · Jun 2025"],
      ["Degree in Economics", "Universidad de Valencia", "Sep 2020 · Jun 2024"],
    ],
  },
  es: {
    nav: {
      about: "Sobre mí",
      projects: "Proyectos",
      experience: "Experiencia",
      contact: "Contacto",
    },
    hero: {
      eyebrow: "Cloud Engineer & Cloud Architect",
      title: "Diseño plataformas cloud seguras y automatizadas que los equipos pueden operar de verdad.",
      lead:
        "Cloud Engineer & Architect con base en Madrid, centrado en Google Cloud, Azure, Terraform, CI/CD, plataformas de datos, APIs e infraestructura de IA con gobierno claro.",
      ctaPrimary: "Contactar",
      ctaSecondary: "Ver GitHub",
    },
    profile: {
      location: "Madrid, España",
      languages: "Español nativo · Inglés B2/C1 · aprendiendo alemán",
      currentRole: "Rol actual",
      currentRoleValue: "Deloitte · Cloud Engineer & Architect",
      studying: "Estudiando",
      studyGerman: "Alemán",
      studyAzure104: "Microsoft Azure AZ-104",
      studyAzure205: "Microsoft Azure AZ-205",
    },
    theme: {
      light: "Claro",
      dark: "Oscuro",
      switchToLight: "Cambiar a modo claro",
      switchToDark: "Cambiar a modo oscuro",
    },
    proof: {
      cloud: "Datos, BigQuery, Dataform, Dataflow",
      azure: "API Management, Entra ID, hubs de IA",
      devops: "Terraform, GitHub Actions, Docker",
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Trabajo en cloud con disciplina de ingeniería y claridad para el cliente.",
      p1:
        "Trabajo en arquitectura cloud, automatización de infraestructura y backend, principalmente con Google Cloud, Azure, Terraform, GitHub, Python y desarrollo de APIs.",
      p2:
        "Mi foco está en construir arquitecturas altamente disponibles, seguras y trazables, donde los cambios de infraestructura se controlan mediante IaC y CI/CD en vez de depender de cambios manuales.",
      p3:
        "También aporto experiencia de comunicación con cliente: traduzco requisitos en planes técnicos, documento decisiones y uso la IA como acelerador sin delegar el criterio técnico esencial.",
    },
    skills: {
      eyebrow: "Capacidades",
      title: "El stack con el que construyo sistemas cloud.",
    },
    projects: {
      eyebrow: "Proyectos seleccionados",
      title: "Proyectos que muestran la arquitectura detrás del resultado.",
      note:
        "Cada caso está explicado desde el problema, la infraestructura construida y la decisión técnica más difícil.",
      challenge: "Reto",
      impact: "Impacto",
    },
    experience: {
      eyebrow: "Experiencia",
      title: "Trabajo reciente en consultoría cloud y plataformas de datos.",
    },
    education: {
      eyebrow: "Formación y certificaciones",
      title: "Base cloud reforzada con contexto de negocio.",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos de plataformas cloud, automatización e infraestructura de IA.",
    },
    skillGroups: [
      {
        title: "Arquitectura cloud",
        text: "Diseño plataformas seguras y mantenibles en Google Cloud y Azure.",
        items: ["Google Cloud", "Azure", "Networking", "Seguridad", "Alta disponibilidad"],
      },
      {
        title: "Entrega de infraestructura",
        text: "Infraestructura controlada, repetible y auditable.",
        items: ["Terraform", "IaC", "GitHub Actions", "CI/CD", "Docker"],
      },
      {
        title: "Datos e IA",
        text: "Plataformas cloud para analítica, trazabilidad del uso de IA y visibilidad operativa.",
        items: ["BigQuery", "Dataform", "Dataflow", "LookML", "Hubs de IA"],
      },
      {
        title: "Backend y colaboración",
        text: "Conexión de sistemas cloud mediante APIs, documentación y claridad para el cliente.",
        items: ["Python", "APIs REST", "Auth", "Confluence", "Comunicación con cliente"],
      },
    ],
    projectsData: [
      {
        meta: "Infraestructura en tiempo real · Google Cloud",
        title: "Aplicación de ayuda en emergencias",
        description:
          "Proyecto cloud en tiempo real para asistencia en emergencias, construido en Google Cloud con Terraform, Python, BigQuery y Docker.",
        challenge: "La parte más difícil fue trabajar con Google Dataflow estando todavía al inicio de mi trayectoria en cloud.",
        impact:
          "Construí una infraestructura funcional con solo dos meses de experiencia en cloud, demostrando velocidad de aprendizaje y sentido de responsabilidad.",
        tags: ["Terraform", "Python", "BigQuery", "Dataflow", "Docker"],
        links: [
          {
            label: "Demo en LinkedIn",
            url: "https://www.linkedin.com/posts/valentin-vercher-gonzalez-518779200_gcp-streamlit-dataflow-activity-7298708485922299904-sdVh?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADNfCqQB0ihOESfgW4IXQebTzQL877FYBoE",
          },
          { label: "Repositorio", url: "https://github.com/Valenvgon/Dataproject_2/tree/main" },
        ],
      },
      {
        meta: "Proyecto IA · Infraestructura cloud",
        title: "Predicción del transportista óptimo para e-commerce",
        description:
          "Solución de IA entrenada con datos reales de empresa para recomendar el mejor transportista según paquete, origen y destino.",
        challenge:
          "Me encargué de la infraestructura y configuración de Kubernetes, mientras la parte de modelo se trabajó por separado.",
        impact:
          "Un proyecto con valor práctico para Onestic y una vía realista hacia uso operativo.",
        tags: ["Terraform", "Kubernetes", "Python", "LangChain", "Streamlit", "Docker"],
        links: [
          { label: "Video demo", url: "https://www.youtube.com/watch?v=CvT586ZdWs8" },
          { label: "Repositorio", url: "https://github.com/JMontoliu/ONESTIC-PROJECT" },
        ],
      },
      {
        meta: "Producto personal · Full-stack",
        title: "Plataforma de gestión para clínicas de fisioterapia",
        description:
          "Proyecto de producto personal para gestionar historiales, citas, horarios de fisioterapeutas, vacaciones y operaciones de clínica.",
        challenge:
          "La parte más ambiciosa fue un agente de IA conectado a Telegram para crear pacientes y facilitar reservas.",
        impact:
          "El proyecto quedó pausado antes de llegar a producción, pero demuestra pensamiento de producto, autonomía y diseño de extremo a extremo.",
        tags: ["React", "TypeScript", "Python", "Docker", "Bases de datos", "Agente IA"],
        links: [],
      },
    ],
    experienceData: [
      {
        period: "Sep 2025 · Actualidad",
        role: "Cloud Engineer and Architect",
        company: "Deloitte · Madrid",
        text:
          "Interlocución con cliente, coordinación de proyecto, gestión de código y entrega de arquitecturas cloud con IaC y CI/CD en entornos de desarrollo, test y producción. Creación de infraestructura en Azure para un hub de IA con trazabilidad de coste y uso por departamentos.",
        tags: ["Azure API Management", "Python", "APIs REST", "Entra ID", "Gestión de entornos"],
      },
      {
        period: "Mar 2025 · Ago 2025",
        role: "Cloud Engineer",
        company: "Devoteam · Madrid",
        text:
          "Diseño e implementación de una arquitectura Medallion en Google Cloud con BigQuery y Dataform, mejorando la calidad, trazabilidad y reutilización de datos analíticos.",
        tags: ["Google Cloud", "BigQuery", "Dataform", "LookML"],
      },
    ],
    credentialsData: [
      ["HashiCorp Certified: Terraform Associate (003)", "HashiCorp", "Ene 2026"],
      ["Dynatrace Partner Sales Certification", "Dynatrace", "Oct 2025"],
      ["Google Cloud Data Practitioner", "Google", "Mayo 2025"],
      ["Máster en Big Data y Cloud", "EDEM", "Sep 2024 · Jun 2025"],
      ["Grado de Economía", "Universidad de Valencia", "Sep 2020 · Jun 2024"],
    ],
  },
  de: {
    nav: {
      about: "Profil",
      projects: "Projekte",
      experience: "Erfahrung",
      contact: "Kontakt",
    },
    hero: {
      eyebrow: "Cloud Engineer & Cloud Architect",
      title: "Ich entwickle sichere, automatisierte Cloud-Plattformen, die Teams zuverlässig betreiben können.",
      lead:
        "Cloud Engineer & Architect mit Sitz in Madrid, spezialisiert auf Google Cloud, Azure, Terraform, CI/CD, Datenplattformen, APIs und KI-Infrastruktur mit klarer Governance.",
      ctaPrimary: "Kontakt aufnehmen",
      ctaSecondary: "GitHub ansehen",
    },
    profile: {
      location: "Madrid, Spanien",
      languages: "Spanisch als Muttersprache · Englisch B2/C1 · Deutsch im Aufbau",
      currentRole: "Aktuelle Rolle",
      currentRoleValue: "Deloitte · Cloud Engineer & Architect",
      studying: "Aktuell im Fokus",
      studyGerman: "Deutsch",
      studyAzure104: "Microsoft Azure AZ-104",
      studyAzure205: "Microsoft Azure AZ-205",
    },
    theme: {
      light: "Hell",
      dark: "Dunkel",
      switchToLight: "Zum hellen Modus wechseln",
      switchToDark: "Zum dunklen Modus wechseln",
    },
    proof: {
      cloud: "Daten, BigQuery, Dataform, Dataflow",
      azure: "API Management, Entra ID, AI Hubs",
      devops: "Terraform, GitHub Actions, Docker",
    },
    about: {
      eyebrow: "Profil",
      title: "Cloud-Engineering mit technischer Disziplin und klarer Kundenkommunikation.",
      p1:
        "Ich arbeite in den Bereichen Cloud-Architektur, Infrastrukturautomatisierung und Backend-Entwicklung, vor allem mit Google Cloud, Azure, Terraform, GitHub, Python und API-Entwicklung.",
      p2:
        "Mein Fokus liegt auf hochverfügbaren, sicheren und nachvollziehbaren Architekturen, bei denen Infrastrukturänderungen über IaC und CI/CD kontrolliert werden.",
      p3:
        "Zusätzlich bringe ich Erfahrung in der Kundenkommunikation mit: Anforderungen in technische Pläne übersetzen, Entscheidungen dokumentieren und KI als Beschleuniger nutzen, ohne die technische Urteilskraft aus der Hand zu geben.",
    },
    skills: {
      eyebrow: "Kompetenzen",
      title: "Der Stack, mit dem ich Cloud-Systeme umsetze.",
    },
    projects: {
      eyebrow: "Ausgewählte Projekte",
      title: "Projekte, die die Architektur hinter dem Ergebnis zeigen.",
      note:
        "Jedes Projekt zeigt das Problem, die entwickelte Infrastruktur und die wichtigste technische Entscheidung.",
      challenge: "Herausforderung",
      impact: "Ergebnis",
    },
    experience: {
      eyebrow: "Erfahrung",
      title: "Aktuelle Arbeit in Cloud Consulting und Datenplattformen.",
    },
    education: {
      eyebrow: "Studium & Zertifizierungen",
      title: "Cloud-Grundlagen mit Business-Kontext.",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Sprechen wir über Cloud-Plattformen, Automatisierung und KI-Infrastruktur.",
    },
    skillGroups: [
      {
        title: "Cloud-Architektur",
        text: "Sichere und wartbare Plattformen auf Google Cloud und Azure entwickeln.",
        items: ["Google Cloud", "Azure", "Networking", "Security", "High Availability"],
      },
      {
        title: "Bereitstellung von Infrastruktur",
        text: "Kontrollierte, wiederholbare und auditierbare Infrastruktur.",
        items: ["Terraform", "IaC", "GitHub Actions", "CI/CD", "Docker"],
      },
      {
        title: "Daten- & KI-Plattformen",
        text: "Cloud-Grundlagen für Analytics, KI-Nutzungstracking und operative Transparenz.",
        items: ["BigQuery", "Dataform", "Dataflow", "LookML", "AI Hubs"],
      },
      {
        title: "Backend & Zusammenarbeit",
        text: "Cloud-Systeme mit APIs, Dokumentation und klarer Kundenkommunikation verbinden.",
        items: ["Python", "REST APIs", "Auth", "Confluence", "Kundenkommunikation"],
      },
    ],
    projectsData: [
      {
        meta: "Echtzeit-Infrastruktur · Google Cloud",
        title: "App zur Unterstützung in Notfällen",
        description:
          "Ein Echtzeit-Cloud-Projekt für Notfallhilfe, umgesetzt auf Google Cloud mit Terraform, Python, BigQuery und Docker.",
        challenge: "Der schwierigste Teil war die Arbeit mit Google Dataflow in einer sehr frühen Phase meiner Cloud-Erfahrung.",
        impact:
          "Ich habe nach nur zwei Monaten Cloud-Erfahrung eine funktionsfähige Cloud-Infrastruktur aufgebaut: ein klares Signal für Lernkurve und Verantwortungsbewusstsein.",
        tags: ["Terraform", "Python", "BigQuery", "Dataflow", "Docker"],
        links: [
          {
            label: "LinkedIn Demo",
            url: "https://www.linkedin.com/posts/valentin-vercher-gonzalez-518779200_gcp-streamlit-dataflow-activity-7298708485922299904-sdVh?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADNfCqQB0ihOESfgW4IXQebTzQL877FYBoE",
          },
          { label: "Repository", url: "https://github.com/Valenvgon/Dataproject_2/tree/main" },
        ],
      },
      {
        meta: "KI-Projekt · Cloud-Infrastruktur",
        title: "Vorhersage des optimalen Versanddienstleisters für E-Commerce",
        description:
          "Eine KI-Lösung auf Basis echter Unternehmensdaten, um je nach Paket, Ursprung und Ziel den besten Transportanbieter zu empfehlen.",
        challenge:
          "Ich verantwortete die Infrastruktur und Kubernetes-Konfiguration, während das Modell separat entwickelt wurde.",
        impact:
          "Ein Projekt mit praktischem Wert für Onestic und einem realistischen Weg zum operativen Einsatz.",
        tags: ["Terraform", "Kubernetes", "Python", "LangChain", "Streamlit", "Docker"],
        links: [
          { label: "Video Demo", url: "https://www.youtube.com/watch?v=CvT586ZdWs8" },
          { label: "Repository", url: "https://github.com/JMontoliu/ONESTIC-PROJECT" },
        ],
      },
      {
        meta: "Persönliches Produktprojekt · Full-Stack",
        title: "Management-Plattform für Physiotherapie-Kliniken",
        description:
          "Ein Produktkonzept zur Verwaltung von Patientenakten, Terminen, Therapeutenplänen, Urlaub und Klinikprozessen.",
        challenge:
          "Der ambitionierteste Teil war ein KI-Agent mit Telegram-Anbindung für Patientenerfassung und Buchungsunterstützung.",
        impact:
          "Das Projekt wurde vor dem Produktivbetrieb pausiert, zeigt aber Produktdenken, Autonomie und Systemdesign von Ende zu Ende.",
        tags: ["React", "TypeScript", "Python", "Docker", "Datenbanken", "KI-Agent"],
        links: [],
      },
    ],
    experienceData: [
      {
        period: "Seit Sep 2025",
        role: "Cloud Engineer and Architect",
        company: "Deloitte · Madrid",
        text:
          "Kundenkommunikation, Projektkoordination, Code-Management und Umsetzung von Cloud-Architekturen mit IaC und CI/CD über Entwicklungs-, Test- und Produktionsumgebungen hinweg. Aufbau einer Azure-Infrastruktur für einen AI Hub mit Kosten- und Nutzungsnachverfolgung über Abteilungen hinweg.",
        tags: ["Azure API Management", "Python", "REST APIs", "Entra ID", "Umgebungsmanagement"],
      },
      {
        period: "Mär 2025 · Aug 2025",
        role: "Cloud Engineer",
        company: "Devoteam · Madrid",
        text:
          "Entwurf und Implementierung einer Medallion-Datenarchitektur in Google Cloud mit BigQuery und Dataform zur Verbesserung von Qualität, Nachvollziehbarkeit und Wiederverwendung analytischer Daten.",
        tags: ["Google Cloud", "BigQuery", "Dataform", "LookML"],
      },
    ],
    credentialsData: [
      ["HashiCorp Certified: Terraform Associate (003)", "HashiCorp", "Jan 2026"],
      ["Dynatrace Partner Sales Certification", "Dynatrace", "Okt 2025"],
      ["Google Cloud Data Practitioner", "Google", "Mai 2025"],
      ["Master in Big Data und Cloud", "EDEM", "Sep 2024 · Jun 2025"],
      ["Bachelor in Volkswirtschaftslehre", "Universidad de Valencia", "Sep 2020 · Jun 2024"],
    ],
  },
};

const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Theme and language still work for the current session if persistence is blocked.
    }
  },
};

const renderPills = (items) => items.map((item) => `<li>${item}</li>`).join("");

const renderSkills = (langContent) => {
  document.getElementById("skills-grid").innerHTML = langContent.skillGroups
    .map(
      (group) => `
        <article class="skill-card">
          <h3>${group.title}</h3>
          <p>${group.text}</p>
          <ul>${renderPills(group.items)}</ul>
        </article>
      `,
    )
    .join("");
};

const renderProjects = (langContent) => {
  document.getElementById("project-grid").innerHTML = langContent.projectsData
    .map(
      (project) => `
        <article class="project-card">
          <span class="project-meta">${project.meta}</span>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <p><strong>${langContent.projects.challenge}:</strong> ${project.challenge}</p>
          <p><strong>${langContent.projects.impact}:</strong> ${project.impact}</p>
          <ul>${renderPills(project.tags)}</ul>
          <div class="project-links">
            ${
              project.links.length
                ? project.links
                    .map((link) => `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label}</a>`)
                    .join("")
                : ""
            }
          </div>
        </article>
      `,
    )
    .join("");
};

const renderExperience = (langContent) => {
  document.getElementById("experience-list").innerHTML = langContent.experienceData
    .map(
      (item) => `
        <article class="timeline-item">
          <span class="timeline-period">${item.period}</span>
          <h3>${item.role}</h3>
          <p class="timeline-company">${item.company}</p>
          <p>${item.text}</p>
          <ul>${renderPills(item.tags)}</ul>
        </article>
      `,
    )
    .join("");
};

const renderCredentials = (langContent) => {
  document.getElementById("credential-grid").innerHTML = langContent.credentialsData
    .map(
      ([title, issuer, date]) => `
        <article class="credential-card">
          <span class="credential-date">${date}</span>
          <h3>${title}</h3>
          <p>${issuer}</p>
        </article>
      `,
    )
    .join("");
};

const translateStaticText = (langContent) => {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const path = node.dataset.i18n.split(".");
    const value = path.reduce((acc, key) => acc?.[key], langContent);
    if (value) {
      node.textContent = value;
    }
  });
};

const themeMediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
const getSystemTheme = () => (themeMediaQuery?.matches ? "dark" : "light");

let currentLanguage = storage.get("portfolio-language") || "en";
let currentTheme = storage.get("portfolio-theme") || getSystemTheme();

const updateThemeButton = () => {
  const button = document.querySelector(".theme-toggle");
  const label = document.querySelector(".theme-toggle-text");
  const langContent = content[currentLanguage] ?? content.en;
  const isDark = currentTheme === "dark";

  if (!button || !label) return;

  button.setAttribute("aria-pressed", String(isDark));
  button.setAttribute("aria-label", isDark ? langContent.theme.switchToLight : langContent.theme.switchToDark);
  label.textContent = isDark ? langContent.theme.light : langContent.theme.dark;
};

const setTheme = (theme, { persist = true } = {}) => {
  currentTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = currentTheme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    currentTheme === "dark" ? "#071115" : "#eef2ed",
  );
  if (persist) {
    storage.set("portfolio-theme", currentTheme);
  }
  updateThemeButton();
};

const setLanguage = (language) => {
  currentLanguage = language;
  const langContent = content[language] ?? content.en;
  document.documentElement.lang = language;
  document.body.dataset.lang = language;
  translateStaticText(langContent);
  renderSkills(langContent);
  renderProjects(langContent);
  renderExperience(langContent);
  renderCredentials(langContent);

  document.querySelectorAll(".lang-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === language);
  });

  storage.set("portfolio-language", language);
  updateThemeButton();
};

document.querySelectorAll(".lang-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  setTheme(currentTheme === "dark" ? "light" : "dark");
});

themeMediaQuery?.addEventListener("change", (event) => {
  if (storage.get("portfolio-theme")) return;
  setTheme(event.matches ? "dark" : "light", { persist: false });
});

setTheme(currentTheme, { persist: false });
setLanguage(currentLanguage);
