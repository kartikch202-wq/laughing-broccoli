import type { ExperienceEntry } from '@/types/experience';

/**
 * CENTRALIZED EXPERIENCE & INTERNSHIPS DATA
 * ------------------------------------------
 * Replace these editable placeholder entries with your actual internships,
 * roles, dates, company names, and verified accomplishments.
 */
export const experiences: ExperienceEntry[] = [
  {
    id: 'exp-ai-intern-placeholder',
    company: 'Organization Name (Editable Placeholder)',
    role: 'AI / Machine Learning Intern',
    employmentType: 'Internship',
    startDate: 'Month YYYY',
    endDate: 'Month YYYY',
    location: 'Remote / India',
    description:
      'Placeholder entry: Replace with your AI/ML internship responsibilities, model experimentation workflows, and production API integrations.',
    technologies: ['Python', 'Machine Learning', 'FastAPI', 'RAG', 'Docker'],
    achievements: [
      'Editable: Describe a concrete pipeline, feature, or model workflow you built.',
      'Editable: Note how your work improved reliability, latency, or developer experience.',
    ],
    companyMonogram: 'AI',
    isPlaceholder: true,
  },
  {
    id: 'exp-sde-intern-placeholder',
    company: 'Tech Company / Startup (Editable Placeholder)',
    role: 'Software Development Intern',
    employmentType: 'Internship',
    startDate: 'Month YYYY',
    endDate: 'Month YYYY',
    location: 'Hybrid / India',
    description:
      'Placeholder entry: Replace with your software development internship experience across backend APIs, frontend interfaces, and database design.',
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    achievements: [
      'Editable: Highlight full-stack features, API endpoints, or UI modules shipped.',
      'Editable: Mention testing, CI/CD, or code review collaboration practices.',
    ],
    companyMonogram: 'SD',
    isPlaceholder: true,
  },
  {
    id: 'exp-cloud-sec-placeholder',
    company: 'Cloud & Security Lab / Team (Editable Placeholder)',
    role: 'Cloud & Cybersecurity Intern',
    employmentType: 'Internship',
    startDate: 'Month YYYY',
    endDate: 'Month YYYY',
    location: 'Remote / India',
    description:
      'Placeholder entry: Replace with internship work involving cloud deployment, vulnerability assessment, or secure system configuration.',
    technologies: ['AWS', 'Docker', 'Network Security', 'CI/CD', 'Python'],
    achievements: [
      'Editable: Add security checks, cloud automation, or assessment deliverables.',
      'Editable: Add documentation or hardening improvements completed.',
    ],
    companyMonogram: 'CS',
    isPlaceholder: true,
  },
];
