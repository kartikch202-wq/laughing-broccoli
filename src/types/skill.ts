export interface SkillItem {
  name: string;
  iconKey: string;
  summary: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'purple' | 'cyan' | 'neon';
  skills: SkillItem[];
}
