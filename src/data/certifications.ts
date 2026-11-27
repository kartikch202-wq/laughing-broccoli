import type { CertificationEntry } from '@/types/experience';

/**
 * CENTRALIZED CERTIFICATIONS & COURSES DATA
 * -----------------------------------------
 * Add your verified certifications, courses, and credential URLs here.
 */
export const certifications: CertificationEntry[] = [
  {
    id: 'cert-ai-genai-placeholder',
    title: 'Generative AI & LLM Engineering (Editable Placeholder)',
    kind: 'Certification',
    organization: 'Issuing Organization (Edit in certifications.ts)',
    date: 'YYYY',
    credentialUrl: '',
    certificateImage: '/images/certificates/cert-placeholder.svg',
    description:
      'Placeholder certification: Replace with your completed AI, Machine Learning, or Generative AI certification details and verification link.',
    skills: ['Large Language Models', 'RAG', 'Prompt Engineering'],
    isPlaceholder: true,
  },
  {
    id: 'cert-cloud-placeholder',
    title: 'Cloud Architecture & DevOps Foundations (Editable Placeholder)',
    kind: 'Course',
    organization: 'Cloud Provider / Platform (Edit in certifications.ts)',
    date: 'YYYY',
    credentialUrl: '',
    certificateImage: '/images/certificates/cert-placeholder.svg',
    description:
      'Placeholder course: Replace with your AWS, Azure, or Google Cloud certification or specialization.',
    skills: ['AWS', 'Docker', 'CI/CD'],
    isPlaceholder: true,
  },
  {
    id: 'cert-cybersecurity-placeholder',
    title: 'Cybersecurity & Ethical Security Fundamentals (Editable Placeholder)',
    kind: 'Certification',
    organization: 'Security Institute / Platform (Edit in certifications.ts)',
    date: 'YYYY',
    credentialUrl: '',
    certificateImage: '/images/certificates/cert-placeholder.svg',
    description:
      'Placeholder certification: Replace with your cybersecurity coursework, lab badge, or credential link.',
    skills: ['Network Security', 'Vulnerability Assessment'],
    isPlaceholder: true,
  },
];
