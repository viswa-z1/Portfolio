
export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  points: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface NewsItem {
  date: string;
  title: string;
  category: string;
  description: string;
  link?: string;
}
