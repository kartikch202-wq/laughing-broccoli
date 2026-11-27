import type { ProfileData } from '@/types/profile';

/**
 * CENTRALIZED PROFILE CONFIGURATION
 * ---------------------------------
 * Edit this file to update your personal details, bio, education, resume path,
 * social URLs, GitHub username, and "Currently Exploring" topics across the entire site.
 */
export const profile: ProfileData = {
  name: 'Kartik Chaudhary',
  monogram: 'KC',
  title: 'AI Engineer & Software Developer',
  headline: 'I build intelligent systems & digital experiences.',
  animatedRoles: [
    'AI Engineer',
    'Software Developer',
    'Machine Learning Engineer',
    'GenAI Developer',
  ],
  location: 'India',
  // Add your real contact details and social links below:
  email: '',
  phone: '',
  github: '',
  githubUsername: '',
  linkedin: '',
  portfolio: '',
  resume: '/resume/Kartik-Chaudhary-Resume.pdf',
  availability: 'OPEN TO OPPORTUNITIES',
  shortBio:
    "I'm a software developer and AI engineer exploring the intersection of intelligent systems, software engineering, and emerging technologies.",
  bio: [
    "I'm Kartik Chaudhary, a B.Tech graduate currently pursuing my M.Tech, focused on building reliable software systems powered by Artificial Intelligence, Machine Learning, and Generative AI.",
    'Through multiple internships and hands-on engineering projects, I have worked across Python backends, LLM-powered workflows, full-stack web interfaces, cloud deployments, and cybersecurity fundamentals.',
    'Replace these bio paragraphs in src/data/profile.ts with your personal story, research focus, or flagship engineering highlights.',
  ],
  philosophy:
    'Start from clear system architecture, measure real-world behavior, keep interfaces fast and accessible, and ship maintainable software that solves genuine problems.',
  careerGoals:
    'Seeking full-time Software Development, AI Engineering, or Machine Learning Engineer roles where I can build scalable intelligent products, RAG/agent systems, and cloud-native applications.',
  focusPillars: ['AI', 'Software Engineering', 'Generative AI'],
  interests: [
    'Building intelligent applications',
    'Exploring new technologies',
    'Solving real-world problems',
  ],
  education: [
    {
      id: 'mtech',
      degree: 'M.Tech (Pursuing)',
      field: 'Computer Science / AI & Emerging Technologies (Editable)',
      institution: 'Your University Name (Edit in profile.ts)',
      period: 'Present',
      status: 'Pursuing',
      summary:
        'Deepening expertise in Artificial Intelligence, Machine Learning systems, distributed architecture, and applied research.',
      highlights: [
        'Editable: Add thesis topic, coursework, or research focus',
        'Editable: Add GPA, lab involvement, or academic honors',
      ],
      isPlaceholder: true,
    },
    {
      id: 'btech',
      degree: 'B.Tech (Completed)',
      field: 'Computer Science & Engineering (Editable)',
      institution: 'Your Undergraduate Institution (Edit in profile.ts)',
      period: 'Completed',
      status: 'Completed',
      summary:
        'Built strong foundations in algorithms, software engineering, databases, computer networks, and machine learning.',
      highlights: [
        'Editable: Add capstone project or specialization track',
        'Editable: Add graduation year and academic achievements',
      ],
      isPlaceholder: true,
    },
  ],
  exploring: [
    {
      id: 'ai-agents',
      title: 'AI Agents',
      tag: 'Autonomous Workflows',
      description: 'Tool-using agents, planning loops, memory orchestration, and structured evaluation.',
      accent: 'purple',
    },
    {
      id: 'advanced-genai',
      title: 'Advanced Generative AI',
      tag: 'Multimodal & RAG',
      description: 'Hybrid retrieval pipelines, reranking, grounded generation, and inference efficiency.',
      accent: 'cyan',
    },
    {
      id: 'cloud-architecture',
      title: 'Cloud Architecture',
      tag: 'Scalable Infra',
      description: 'Containerized microservices, serverless workloads, and cost-aware cloud design.',
      accent: 'neon',
    },
    {
      id: 'llm-applications',
      title: 'LLM Applications',
      tag: 'Production Systems',
      description: 'Guardrails, streaming APIs, latency optimization, and observability for LLM apps.',
      accent: 'purple',
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      tag: 'AppSec & Defense',
      description: 'Threat modeling, secure API design, vulnerability assessment, and AI security.',
      accent: 'cyan',
    },
    {
      id: 'distributed-systems',
      title: 'Distributed Systems',
      tag: 'Reliability',
      description: 'Fault-tolerant queues, consensus basics, caching strategies, and event-driven pipelines.',
      accent: 'neon',
    },
  ],
};
