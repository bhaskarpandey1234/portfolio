import type { PortfolioProfile } from "@/components/portfolio/portfolio-types";

export const PRIVATE_PROFILE_KEY = "7q9m2xk4vn8rl6c";

export const springBootProfile: PortfolioProfile = {
  slug: PRIVATE_PROFILE_KEY,
  title: "Bhaskar Pandey — React & Spring Boot Developer",
  description:
    "Bhaskar Pandey builds full-stack products with React, Java, Spring Boot, PostgreSQL, and reliable delivery workflows.",
  hero: {
    role: "React & Spring Boot Developer",
    summary:
      "I build responsive React interfaces and reliable Java/Spring Boot services for products that need thoughtful user flows, secure APIs, and dependable data systems.",
  },
  about: {
    paragraphs: [
      "I am a full-stack developer with experience building React frontends, Java and Spring Boot backends, REST APIs, and PostgreSQL-backed workflows.",
      "I enjoy turning product requirements into clear interfaces and maintainable services, with a focus on authentication, testing, automation, and practical delivery.",
    ],
    details: [
      { label: "Based in", value: "Haldwani, Uttarakhand, India" },
      { label: "Experience", value: "Full-stack development across React, Java, and Spring Boot" },
      { label: "Education", value: "B.Tech in Computer Science & Engineering · CGPA 8.0" },
    ],
  },
  projects: [
    {
      id: "turisqua",
      title: "Turisqua",
      eyebrow: "Tourism & marketplace platform",
      status: "Full-stack product",
      description:
        "A tourism discovery and marketplace platform connecting travelers, local listings, and meetup workflows.",
      categories: ["ai-fs", "webapp"],
      technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL/PostGIS", "Redis"],
      overview:
        "Turisqua brings tourism discovery, marketplace listings, and local meetups into one focused experience.",
      architecture:
        "React and TypeScript power the interface while Spring Boot APIs, PostgreSQL/PostGIS, Redis, Supabase Auth, Docker, and GitHub Actions support the product workflow.",
      highlights: [
        "Built responsive discovery and marketplace interfaces with REST API integrations.",
        "Implemented Spring Boot onboarding, authentication, and access-controlled workflows.",
        "Added location-aware search with PostGIS and cached travel content with Redis.",
      ],
      preview: "turisqua",
      liveUrl: "#turisqua-live",
      sourceUrl: "#turisqua-source",
    },
    {
      id: "lunanote",
      title: "Luna Note",
      eyebrow: "Reading & collaboration workspace",
      status: "Selected project",
      description:
        "A responsive reading and collaboration workspace with chat, dashboards, authentication, and multilingual support.",
      categories: ["ai-fs", "webapp"],
      technologies: ["React", "TypeScript", "Java", "Spring Boot", "Supabase", "PostgreSQL", "Playwright"],
      overview:
        "Luna Note combines reading experiences, chat history, and user dashboards in a calm, responsive product flow.",
      architecture:
        "Reusable React components connect to authenticated REST APIs and PostgreSQL-backed data, with Playwright covering multilingual and user-flow behavior.",
      highlights: [
        "Built reusable React components for reading, chat, and dashboard workflows.",
        "Integrated REST APIs with authentication and authorization checks.",
        "Implemented multilingual interfaces and automated localization tests with Playwright.",
      ],
      preview: "lunanote",
      liveUrl: "#lunanote-live",
      sourceUrl: "#lunanote-source",
    },
  ],
  experience: [
    {
      id: "telic",
      company: "Telic Info Services Pvt. Ltd.",
      role: "Full Stack Developer",
      dates: "Oct 2025 – Sep 2026",
      location: "Tamil Nadu · Remote",
      highlights: [
        "Built full-stack applications with React frontends, Java and Spring Boot backends, and PostgreSQL databases.",
        "Developed secure REST APIs for authentication, payments, chat, analytics, and role-based workflows.",
        "Created responsive React components and user flows for dashboards, onboarding, and interactive experiences.",
        "Implemented caching, automated testing, and CI/CD workflows with Redis, Docker, Playwright, and GitHub Actions.",
      ],
      technologies: ["React", "Java", "Spring Boot", "PostgreSQL", "Redis", "Docker"],
    },
    {
      id: "pearlthoughts",
      company: "PearlThoughts",
      role: "Backend Developer Intern",
      dates: "Sep 2025 – Oct 2025",
      location: "Tamil Nadu · Remote",
      highlights: [
        "Developed REST APIs for patient and doctor onboarding, doctor search, and appointment workflows.",
        "Implemented JWT authentication, password hashing, OTP verification, and Google OAuth with Passport.js.",
        "Designed appointment booking logic and automated email notifications for booking changes.",
      ],
      technologies: ["NestJS", "REST APIs", "JWT", "PostgreSQL"],
    },
    {
      id: "workfall-frontend",
      company: "Workfall (India) Pvt. Ltd.",
      role: "Frontend Developer Intern",
      dates: "May 2025 – Jul 2025",
      location: "Bengaluru · Remote",
      highlights: [
        "Converted Figma designs into responsive, reusable React and Next.js components with TypeScript and Tailwind CSS.",
        "Integrated APIs and implemented forms and state management for a live blog application.",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      id: "backend-intern",
      company: "Workfall (India) Pvt. Ltd.",
      role: "Backend Developer Intern",
      dates: "Nov 2024 – Jan 2025",
      location: "Bengaluru · Remote",
      highlights: [
        "Designed backend systems with Spring Boot, JWT, MongoDB, and PostgreSQL.",
        "Built REST APIs with Twilio messaging, scheduled email jobs, and PDF generation integrations.",
        "Supported hospital, ticket booking, and IRCTC-like application workflows.",
      ],
      technologies: ["Spring Boot", "JWT", "MongoDB", "PostgreSQL"],
    },
  ],
  technologies: [
    ["java", "Java", ["backend"], "J", "#e76f00", "Backend language", "Enterprise", "Spring Boot, REST APIs, JVM", ["OOP", "Concurrency", "JVM"]],
    ["spring-boot", "Spring Boot", ["backend"], "S", "#6db33f", "Backend framework", "Core framework", "REST APIs, Security, Data", ["REST", "Spring Security", "JPA"]],
    ["react", "React", ["frontend"], "R", "#00d8ff", "Frontend library", "Core frontend", "Components, hooks, and product flows", ["Hooks", "State", "Reusable UI"]],
    ["typescript", "TypeScript", ["frontend"], "TS", "#3178c6", "Typed language", "Core standard", "Typed interfaces and safer refactors", ["Generics", "Strict mode", "API contracts"]],
    ["postgresql", "PostgreSQL", ["database"], "P", "#336791", "Relational database", "Primary data", "Schema modeling, indexing, and query design", ["ACID", "PostGIS", "SQL"]],
    ["redis", "Redis", ["database", "backend"], "◆", "#d82c20", "Cache and broker", "Performance", "Caching, sessions, locks, and fast data access", ["Caching", "Sessions", "Pub/Sub"]],
    ["docker", "Docker", ["devops"], "▣", "#2496ed", "Containerization", "Delivery", "Reproducible developer and production environments", ["Compose", "Images", "Services"]],
    ["playwright", "Playwright", ["devops"], "▶", "#2ead33", "E2E testing", "Quality", "Reliable browser automation and workflow coverage", ["E2E", "Cross-browser", "Automation"]],
    ["github-actions", "GitHub Actions", ["devops"], "GH", "#181717", "CI/CD", "Automation", "Automated testing and delivery workflows", ["CI", "Testing", "Deployments"]],
  ].map(([id, name, categories, mark, markColor, eyebrow, status, description, tags]) => ({
    id: id as string,
    name: name as string,
    categories: categories as PortfolioProfile["technologies"][number]["categories"],
    mark: mark as string,
    markColor: markColor as string,
    eyebrow: eyebrow as string,
    status: status as string,
    description: description as string,
    tags: tags as string[],
  })),
  contact: {
    email: "bhaskarindiapandey@gmail.com",
    linkedin: "https://www.linkedin.com/in/bhaskar-pandey-4525472a3/",
    github: "https://github.com/bhaskarpandey1234",
  },
  metadata: {
    title: "Bhaskar Pandey — React & Spring Boot Developer",
    description:
      "React, Java, and Spring Boot portfolio featuring full-stack products, secure APIs, and reliable delivery workflows.",
  },
};
