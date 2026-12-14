export type ProjectCategory = "ai-fs" | "webapp" | "arch";
export type ProjectPreview = "turisqua" | "lunanote" | "ticket" | "schedula";
export type TechCategory = "frontend" | "backend" | "database" | "devops" | "languages" | "integrations";

export type Project = {
  id: string;
  title: string;
  eyebrow: string;
  status: string;
  description: string;
  categories: ProjectCategory[];
  technologies: string[];
  overview: string;
  architecture: string;
  highlights: string[];
  result?: string;
  preview: ProjectPreview;
  dates?: string;
  liveUrl?: string;
  sourceUrl?: string;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  current?: boolean;
  highlights: string[];
  technologies: string[];
};

export type Technology = {
  id: string;
  name: string;
  categories: TechCategory[];
  icon?: string;
  mark: string;
  markColor: string;
  eyebrow: string;
  status: string;
  description: string;
  tags: string[];
};

export type PortfolioProfile = {
  compact?: boolean;
  slug: string;
  title: string;
  description: string;
  hero: {
    role: string;
    summary: string;
  };
  about: {
    paragraphs: string[];
    achievements?: Array<{ label: string; value: string }>;
    details: Array<{ label: string; value: string }>;
  };
  projects: Project[];
  experience: ExperienceEntry[];
  technologies: Technology[];
  resumeHref?: string;
  contact: {
    email: string;
    linkedin: string;
    showProfileLinks?: boolean;
    leetcode?: string;
    hackerrank?: string;
    github: string;
  };
  metadata: {
    title: string;
    description: string;
  };
};
