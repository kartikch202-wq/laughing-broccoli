export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  employmentType: 'Internship' | 'Full-time' | 'Part-time' | 'Research' | 'Contract';
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  technologies: string[];
  achievements: string[];
  companyLogo?: string;
  companyMonogram: string;
  isPlaceholder?: boolean;
}

export type CredentialKind =
  | 'Certification'
  | 'Award'
  | 'Hackathon'
  | 'Achievement'
  | 'Course'
  | 'Publication';

export interface CertificationEntry {
  id: string;
  title: string;
  kind: CredentialKind;
  organization: string;
  date: string;
  credentialUrl?: string;
  certificateImage: string;
  description: string;
  skills?: string[];
  isPlaceholder?: boolean;
}

export interface AchievementEntry {
  id: string;
  title: string;
  category: 'Hackathon' | 'Award' | 'Publication' | 'Recognition';
  organization: string;
  date: string;
  description: string;
  link?: string;
  isPlaceholder?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail' | 'globe' | 'terminal';
  isPlaceholder?: boolean;
}
