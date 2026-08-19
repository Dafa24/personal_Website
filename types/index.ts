// Data types for CV and portfolio content

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  location?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
  location?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
  metrics?: string[];
  imageUrl?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'language' | 'framework' | 'tool' | 'design' | 'soft';
  level: number; // 1-10
  description?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  focus: string[];
  location?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

export interface Organization {
  role: string;
  organization: string;
  period: string;
  description: string[];
}

// Main portfolio data structure
export interface PortfolioData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  education: Education;
  certifications: Certification[];
  organizations: Organization[];
  designSkills: string[]; // From skill.txt
}

// Animation types
export interface AnimationConfig {
  type: 'fade' | 'slide' | 'scale' | 'rotate';
  direction?: 'up' | 'down' | 'left' | 'right';
  duration: number;
  delay: number;
  once?: boolean;
}

// Component props
export interface SectionProps {
  id?: string;
  className?: string;
  animation?: AnimationConfig;
}

// Social link type
export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}