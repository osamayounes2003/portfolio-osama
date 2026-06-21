export type ProjectStatus = 'completed' | 'in-progress' | 'archived';

export interface ProjectScreenshot {
  url: string;
  alt: string;
  group?: string;
}

export interface Project {
  id: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  language: string;
  status: ProjectStatus;
  stars?: number;
  forks?: number;
  updatedAt?: string;
  githubUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
  videoUrl?: string;
  technologies: string[];
  screenshots: ProjectScreenshot[];
  featured?: boolean;
  isLocal?: boolean;
  displayType?: 'mobile' | 'web';
}

export interface ProjectFilter {
  language: string;
  status: string;
  search: string;
}

export interface PortfolioStats {
  totalProjects: number;
  totalStars: number;
  totalForks: number;
  languages: string[];
}
