import type { PortfolioProfile, Technology, TechCategory } from "@/components/portfolio/portfolio-types";

export const PRIVATE_PROFILE_KEY = "7q9m2xk4vn8rl6c";

const skills: [TechCategory, string, string, string, string?][] = [
  ["languages","Java","JV","Built Spring Boot services for booking and payment workflows.","openjdk"],
  ["languages","JavaScript","JS","Connected interactive interfaces to REST APIs.","javascript"],
  ["languages","TypeScript","TS","Typed React components and API responses.","typescript"],
  ["languages","SQL","SQL","Optimized queries for application dashboards."],
  ["languages","HTML","H5","Structured forms and article pages.","html5"],
  ["languages","CSS","CSS","Adapted layouts to mobile and desktop screens.","css"],
  ["frontend","React","RE","Built patient, doctor and clinic portals.","react"],
  ["frontend","Next.js","N","Created reusable blog components and search pages.","nextdotjs"],
  ["frontend","Tailwind CSS","TW","Translated blog designs into responsive layouts.","tailwindcss"],
  ["frontend","Figma","Fi","Implemented design mockups as reusable React components."],
  ["backend","Spring Boot","SB","Built healthcare and reservation APIs.","spring"],
  ["backend","Spring Data JPA","JPA","Managed healthcare records through repositories.","spring"],
  ["backend","Hibernate","HB","Mapped Java entities to PostgreSQL tables."],
  ["backend","Node.js","JS","Powered travel discovery and planning services.","nodedotjs"],
  ["backend","Express.js","Ex","Handled API requests for Turisqua."],
  ["backend","NestJS","NS","Developed onboarding and doctor search endpoints."],
  ["backend","TypeORM","ORM","Connected NestJS services to PostgreSQL."],
  ["backend","REST APIs","API","Integrated appointment, payment and messaging services."],
  ["database","PostgreSQL","PG","Stored booking and travel data.","postgresql"],
  ["database","MongoDB","M","Worked with document storage in Spring Boot services.","mongodb"],
  ["database","Redis","R","Cached frequently requested data to speed up responses.","redis"],
  ["database","Supabase","SU","Supported data services for Turisqua."],
  ["integrations","JWT","JWT","Authenticated protected API requests."],
  ["integrations","OAuth 2.0","OA","Integrated Google sign-in with Passport.js."],
  ["integrations","Passport.js","P","Handled authentication in NestJS."],
  ["integrations","Razorpay","RP","Reserved appointment slots during checkout and automated refunds."],
  ["integrations","Twilio","TW","Integrated messaging into Spring Boot APIs."],
  ["integrations","WhatsApp API","WA","Connected business messaging to application workflows."],
  ["devops","Docker","D","Containerized application services for delivery.","docker"],
  ["devops","GitHub Actions","GH","Automated testing and delivery workflows.","github"],
  ["devops","CI/CD","CI","Ran automated tests in delivery pipelines."],
  ["devops","Playwright","PW","Automated browser tests for web applications."],
  ["devops","Git","G","Tracked application changes across projects.","git"],
];

const technologies = skills.map<Technology>(([category,name,mark,description,icon]) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name, mark, icon, description, categories: [category], markColor: "#12665e",
  eyebrow: name, status: "Applied skills", tags: [category],
}));

const description = "Bhaskar Pandey builds healthcare and travel applications with React, TypeScript, Java and Spring Boot, including real-time clinic queues and multilingual AI assistants.";

export const springBootProfile: PortfolioProfile = {
  compact: true,
  slug: PRIVATE_PROFILE_KEY,
  title: "Bhaskar Pandey — React & Spring Boot Developer",
  description,
  resumeHref: "",
  hero: {
    role: "React & Spring Boot Developer",
    summary:
      "I build full-stack applications using React, TypeScript, Java, and Spring Boot. My work spans healthcare and travel platforms, from real-time booking systems and multilingual AI assistants to improving dashboard load times by 50% and reducing database query latency by over 80%.",
  },
  about: {
    paragraphs: [
      "At Telic, I worked on healthcare and travel applications. One problem I tackled was keeping a clinic slot available to a patient during checkout without letting someone else book it.",
      "I also worked on making slow interactions faster. In Turisqua, loading country and city data together helped cut dashboard load time from two seconds to one.",
    ],
    details: [
      { label: "Location", value: "Haldwani, Uttarakhand, India" },
      { label: "Experience", value: "1 year of experience, plus internships" },
      { label: "Degree", value: "B.Tech in Computer Science and Engineering" },
      { label: "Institute", value: "Bipin Tripathi Kumaon Institute of Technology" },
      { label: "Graduation", value: "2024" },
      { label: "CGPA", value: "8.0" },
      { label: "Specialization", value: "Full Stack Development" },
    ],
    achievements: [
      { value: "50%", label: "Lower dashboard load time" },
      { value: "80%+", label: "Lower database query latency" },
      { value: "45%", label: "Faster AI response time" },
      { value: "95+", label: "Patient page Lighthouse score" },
    ],
  },
  projects: [
    {
      result: "45% faster AI responses",
      id: "schedula", preview: "schedula", title: "Schedula",
      eyebrow: "Healthcare Appointment & Clinic Management Platform",
      status: "Featured project", dates: "April 2026 – September 2026",
      categories: ["ai-fs", "webapp", "arch"],
      description: "Patients can book and pay for appointments, check in and follow their place in the clinic queue.",
      technologies: ["React", "TypeScript", "Java", "Spring Boot", "Spring Data JPA", "Hibernate", "PostgreSQL", "Redis", "Docker", "Razorpay", "Git"],
      overview: "Separate portals for patients, doctors, clinic staff and administrators coordinate scheduling, payments and check-in.",
      architecture: "The booking service holds a patient’s slot while Razorpay processes payment.",
      highlights: [
        "Prevented double bookings and duplicate charges, and automated refunds for cancellations.",
        "Issued check-in tokens with live queue position updates.",
        "Parallel tool calls cut AI assistant response time by 45%, from 4.2s to 2.3s.",
        "Patient pages achieved Lighthouse scores of 95+.",
      ],
    },
    {
      result: "50% lower dashboard load time",
      id: "turisqua", preview: "turisqua", title: "Turisqua",
      eyebrow: "Travel Discovery & Community Platform",
      status: "Travel platform", dates: "December 2025 – March 2026",
      categories: ["webapp"],
      description: "Travelers can discover destinations, plan trips, join local communities and find seller services.",
      technologies: ["React", "TypeScript", "Node.js", "Express.js", "Supabase", "PostgreSQL", "Playwright"],
      overview: "Connected travel and seller portals bring local services and community discovery into trip planning.",
      architecture: "The travel dashboard requests country and city data in parallel while the daily brief streams in.",
      highlights: [
        "Cut dashboard load time by 50%, from 2.0s to 1.0s.",
        "Added swipe navigation, touch interactions and responsive mobile layouts.",
      ],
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
        "Built React and TypeScript applications with Java, Spring Boot, Node.js, Express.js and PostgreSQL.",
        "Reduced dashboard load times by 50% and database query latency by over 80%.",
        "Integrated payments, email, SMS, WhatsApp and AI features through REST APIs.",
        "Built a voice assistant for managing appointments in English, Hindi and Hinglish.",
        "Automated testing and CI/CD with Playwright, Docker and GitHub Actions, and cached responses with Redis.",
      ],
      technologies: ["React", "TypeScript", "Java", "Spring Boot", "Node.js", "Express.js", "PostgreSQL", "Redis", "Docker"],
    },
    {
      id: "pearlthoughts",
      company: "PearlThoughts",
      role: "Backend Developer Intern",
      dates: "Sep 2025",
      location: "Tamil Nadu · Remote",
      highlights: [
        "Used NestJS, TypeORM and PostgreSQL to build REST APIs for patient and doctor onboarding, doctor search, and appointment workflows.",
        "Implemented JWT authentication, password hashing, OTP verification, and Google OAuth with Passport.js.",
        "Automated email notifications for appointment bookings, cancellations and rescheduling.",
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
        "Integrated APIs, forms and state management for paginated blog search, filters, tech news and tag pages.",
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
        "Built services for hospital management, movie ticket booking and railway reservations.",
      ],
      technologies: ["Spring Boot", "JWT", "MongoDB", "PostgreSQL"],
    },
  ],
  technologies,
  contact: {
    showProfileLinks: true,
    leetcode: "https://leetcode.com/u/bhaskarindiapandey/",
    hackerrank: "https://www.hackerrank.com/profile/bhaskarindiapan1",
    email: "bhaskarindiapandey@gmail.com",
    linkedin: "https://www.linkedin.com/in/bhaskar-pandey-4525472a3/",
    github: "https://github.com/bhaskarpandey1234",
  },
  metadata: {
    title: "Bhaskar Pandey — React & Spring Boot Developer",
    description,
  },
};
