export type ProjectCategory = 'all' | 'aiml' | 'fullstack' | 'systems';

export interface ProjectItem {
  id: string;
  path: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  isFlagship?: boolean;
  title: string;
  description: string;
  tags: string[];
  primaryTag?: string;
  sourceLabel: string;
  sourceUrl: string;
  demoLabel: string;
  icon:
    | 'folder'
    | 'satellite'
    | 'book'
    | 'restaurant'
    | 'movie'
    | 'wallet'
    | 'memory';
  architecture: {
    overview: string;
    highlights: string[];
    metrics: { label: string; value: string }[];
  };
}

export interface CertificationItem {
  id: string;
  issuerTag: string;
  title: string;
  description: string;
  organization: string;
  status: string;
  icon: 'verified' | 'code' | 'lightbulb' | 'trophy';
  verifiedSkills: string[];
  details: string;
}

export interface EducationItem {
  id: string;
  status: string;
  batch: string;
  institution: string;
  degree: string;
  specialization?: string;
  description: string;
  highlights?: string[];
  honorAward?: string;
  tierLabel: string;
  location: string;
  accent: 'primary' | 'secondary';
}

export interface SkillGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: 'data' | 'web' | 'database' | 'tools' | 'psychology';
  skills?: { name: string; highlighted?: boolean }[];
  competencies?: { title: string; subtitle: string }[];
  footerLabel: string;
  footerValue: string;
  colSpan?: string;
}
