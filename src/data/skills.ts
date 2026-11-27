import type { SkillCategory } from '@/types/skill';

/**
 * CENTRALIZED TECHNICAL SKILLS DATA
 * ---------------------------------
 * Add, remove, or reorder skill categories and items here without touching UI components.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for systems, AI pipelines, and full-stack web applications.',
    accent: 'purple',
    skills: [
      { name: 'Python', iconKey: 'code', summary: 'AI/ML pipelines, FastAPI backends & automation' },
      { name: 'Java', iconKey: 'cpu', summary: 'Object-oriented systems & backend services' },
      { name: 'C', iconKey: 'terminal', summary: 'Low-level memory, pointers & systems fundamentals' },
      { name: 'JavaScript', iconKey: 'braces', summary: 'Interactive web UIs & asynchronous runtime' },
      { name: 'TypeScript', iconKey: 'shield-check', summary: 'Type-safe frontend and API architectures' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Statistical modeling, neural networks, and end-to-end applied ML.',
    accent: 'cyan',
    skills: [
      { name: 'Machine Learning', iconKey: 'brain', summary: 'Supervised/unsupervised modeling & evaluation' },
      { name: 'Deep Learning', iconKey: 'network', summary: 'Neural architectures, training & representation learning' },
      { name: 'NLP', iconKey: 'message-square', summary: 'Text classification, embeddings & semantic search' },
      { name: 'Computer Vision', iconKey: 'eye', summary: 'Visual feature extraction & detection workflows' },
      { name: 'Data Science', iconKey: 'bar-chart', summary: 'Feature engineering, EDA & reproducible experiments' },
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    subtitle: 'Modern LLM engineering, retrieval pipelines, and agentic orchestration.',
    accent: 'neon',
    skills: [
      { name: 'Large Language Models', iconKey: 'sparkles', summary: 'Model selection, inference & fine-tuning workflows' },
      { name: 'Prompt Engineering', iconKey: 'wand', summary: 'Structured outputs, few-shot & evaluation harnesses' },
      { name: 'RAG', iconKey: 'database', summary: 'Chunking, embeddings, retrieval & citation grounding' },
      { name: 'AI Agents', iconKey: 'bot', summary: 'Tool calling, multi-step reasoning & state control' },
      { name: 'Vector Databases', iconKey: 'layers', summary: 'ANN indexing & metadata-filtered semantic lookup' },
      { name: 'LangChain', iconKey: 'workflow', summary: 'Composable chains, retrievers & agent workflows' },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Responsive frontends, high-throughput APIs, and production web engineering.',
    accent: 'purple',
    skills: [
      { name: 'React', iconKey: 'atom', summary: 'Component architecture, hooks & performance tuning' },
      { name: 'Next.js', iconKey: 'globe', summary: 'SSR, routing & full-stack web applications' },
      { name: 'Node.js', iconKey: 'server', summary: 'Event-driven backend services & tooling' },
      { name: 'FastAPI', iconKey: 'zap', summary: 'High-speed typed Python APIs for ML inference' },
      { name: 'REST APIs', iconKey: 'plug', summary: 'Contract design, validation & error handling' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Multi-cloud familiarity, containerization, and automated delivery workflows.',
    accent: 'cyan',
    skills: [
      { name: 'AWS', iconKey: 'cloud', summary: 'Compute, storage, IAM & managed cloud services' },
      { name: 'Azure', iconKey: 'cloud-cog', summary: 'Cloud workloads & AI service integration' },
      { name: 'Google Cloud', iconKey: 'cloud-lightning', summary: 'Compute, storage & cloud-native deployment' },
      { name: 'Docker', iconKey: 'box', summary: 'Reproducible containers & multi-stage builds' },
      { name: 'Git', iconKey: 'git-branch', summary: 'Branching workflows, rebasing & code history' },
      { name: 'GitHub', iconKey: 'git-pull-request', summary: 'Collaboration, code review & repository automation' },
      { name: 'CI/CD', iconKey: 'refresh-cw', summary: 'Automated testing, linting & deployment pipelines' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Security-first engineering across networks, applications, and assessments.',
    accent: 'neon',
    skills: [
      { name: 'Network Security', iconKey: 'lock', summary: 'Traffic analysis, protocols & perimeter defense' },
      { name: 'Ethical Security Fundamentals', iconKey: 'shield', summary: 'Threat modeling & defensive security posture' },
      { name: 'Security Tools', iconKey: 'wrench', summary: 'Reconnaissance, auditing & inspection utilities' },
      { name: 'Vulnerability Assessment', iconKey: 'scan', summary: 'Identifying misconfigurations & OWASP risks' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational, document, and in-memory data stores for modern applications.',
    accent: 'purple',
    skills: [
      { name: 'MySQL', iconKey: 'database', summary: 'Relational schemas, joins & query indexing' },
      { name: 'PostgreSQL', iconKey: 'table', summary: 'ACID transactions, JSONB & vector extensions' },
      { name: 'MongoDB', iconKey: 'file-json', summary: 'Document modeling & aggregation pipelines' },
      { name: 'Redis', iconKey: 'flame', summary: 'In-memory caching, rate limiting & pub/sub' },
    ],
  },
];
