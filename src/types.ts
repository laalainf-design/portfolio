export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  githubUrl: string;
  demoType: 'spam-classifier' | 'mnist' | 'titanic-eda' | 'website-testing';
  highlights: string[];
  category: 'Machine Learning' | 'Computer Vision' | 'Data Science' | 'Software Testing';
  featured: boolean;
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  category: 'Programming' | 'Machine Learning' | 'Tools';
  description: string;
  popular?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  status: string;
  institution: string;
  location: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  category: string;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
