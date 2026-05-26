export type SocialIcon = 'Github' | 'Facebook' | 'Instagram' | 'Globe';

export interface SocialLink {
  name: string;
  url: string;
  icon: SocialIcon;
  note?: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  location: string;
  university: string;
  faculty?: string;
  universityLogo?: string;
  cycle: string;
  status: string;
  email: string;
  avatar: string;
  socials: SocialLink[];
}

export interface Highlight {
  value: string;
  label: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  period: string;
  stack: string[];
  summary: string;
  impact: string;
  problem: string;
  solution: string;
  documentation: string[];
  deliverables: string[];
  metrics: Metric[];
}

export interface Chapter {
  number: number;
  title: string;
  objective: string;
  summary: string;
}

export interface PortfolioSection {
  id: string;
  title: string;
  eyebrow: string;
  icon: string;
  summary: string;
  projects: Project[];
  chapters: Chapter[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  highlights: Highlight[];
  skills: string[];
  sections: PortfolioSection[];
}
