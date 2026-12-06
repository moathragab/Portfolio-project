export interface PersonalInfo {
  fullName: string;
  brandLogo: string;
  roles: string[];
  bio: string;
  avatarUrl: string;
  cvUrl: string;
  location: string;
  email: string;
  availabilityText: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SkillItem {
  name: string;
  level: number; // من 0 إلى 100
}

export interface SkillGroup {
  title: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}