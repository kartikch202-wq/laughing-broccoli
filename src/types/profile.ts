export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  status: 'Completed' | 'Pursuing';
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface ExploringItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  accent: 'purple' | 'cyan' | 'neon';
}

export interface ProfileData {
  name: string;
  monogram: string;
  title: string;
  headline: string;
  animatedRoles: string[];
  location: string;
  email: string;
  phone: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  portfolio: string;
  resume: string;
  availability: string;
  shortBio: string;
  bio: string[];
  philosophy: string;
  careerGoals: string;
  focusPillars: string[];
  interests: string[];
  education: EducationEntry[];
  exploring: ExploringItem[];
}
