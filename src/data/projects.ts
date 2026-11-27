import type { ProjectItem } from '@/types/project';

/**
 * CENTRALIZED PROJECTS DATA
 * -------------------------
 * Add, remove, or update projects here. Each project automatically gets
 * a dedicated detail page at `/projects/:slug`.
 * Leave `githubUrl` / `liveUrl` empty until you have real links to share.
 */
export const projects: ProjectItem[] = [
  {
    id: 'proj-genai-rag',
    slug: 'neural-knowledge-rag-assistant',
    title: 'Context-Aware Enterprise RAG Assistant',
    shortDescription:
      'Editable project template for a Retrieval-Augmented Generation assistant with source citations, vector search, and FastAPI streaming.',
    category: 'Generative AI',
    technologies: ['Python', 'LangChain', 'FastAPI', 'Vector Databases', 'React', 'TypeScript'],
    image: '/images/projects/project-genai.svg',
    imageAlt: 'Abstract neural retrieval interface preview',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    status: 'Editable Template',
    overview:
      'Placeholder project overview: Designed to showcase how a production RAG workflow indexes technical documents, retrieves relevant chunks, and produces grounded responses with verifiable citations.',
    problemStatement:
      'Standard LLM responses can hallucinate or miss domain-specific context when answering questions over private technical documentation and codebase knowledge.',
    solution:
      'Implemented a modular ingestion and retrieval architecture combining semantic chunking, vector similarity search, prompt grounding, and source attribution in a responsive web UI.',
    architecture: [
      'Document ingestion pipeline with metadata tagging and chunk overlap',
      'Embedding generation & vector index query layer',
      'FastAPI backend with validation, streaming responses, and citation mapping',
      'React + TypeScript frontend for conversational exploration and source inspection',
    ],
    keyFeatures: [
      'Grounded answers with inline document chunk references',
      'Configurable retrieval parameters and prompt templates',
      'Clean modular separation between ingestion, retrieval, and UI',
    ],
    challenges: [
      'Balancing chunk size and overlap for technical documentation recall',
      'Structuring prompt constraints so unsupported claims are surfaced clearly',
    ],
    screenshots: [
      {
        src: '/images/projects/project-genai.svg',
        caption: 'RAG architecture & retrieval workspace preview (placeholder visual)',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'proj-ai-agent',
    slug: 'autonomous-ai-research-agent',
    title: 'Multi-Step AI Workflow Agent',
    shortDescription:
      'Editable project template demonstrating an agentic planner that decomposes tasks, invokes structured tools, and synthesizes outputs.',
    category: 'Artificial Intelligence',
    technologies: ['Python', 'AI Agents', 'Large Language Models', 'FastAPI', 'Redis'],
    image: '/images/projects/project-ai.svg',
    imageAlt: 'Autonomous AI agent node graph preview',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    status: 'Editable Template',
    overview:
      'Placeholder project overview: Demonstrates structured agent orchestration where complex queries are broken into deterministic tool calls with bounded execution steps.',
    problemStatement:
      'Single-prompt LLM interactions often struggle with multi-step reasoning, external tool integration, and state tracking across intermediate subtasks.',
    solution:
      'Built an explicit planner-executor loop with typed tool schemas, execution trace logging, and step limits to keep agent behavior predictable and inspectable.',
    architecture: [
      'Task decomposition planner outputting typed step plans',
      'Sandboxed tool registry with schema validation',
      'Redis-backed execution state and trace cache',
    ],
    keyFeatures: [
      'Step-by-step execution trace visibility',
      'Strict tool input/output validation',
      'Bounded iterations and graceful error recovery',
    ],
    challenges: [
      'Preventing runaway tool loops via explicit step budgets',
      'Handling malformed tool arguments gracefully',
    ],
    screenshots: [
      {
        src: '/images/projects/project-ai.svg',
        caption: 'Agent orchestration pipeline preview (placeholder visual)',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'proj-ml-classifier',
    slug: 'predictive-telemetry-ml-pipeline',
    title: 'End-to-End ML Inference Pipeline',
    shortDescription:
      'Editable project template covering feature engineering, model evaluation, and containerized REST inference.',
    category: 'Machine Learning',
    technologies: ['Python', 'Machine Learning', 'Data Science', 'Docker', 'PostgreSQL'],
    image: '/images/projects/project-ml.svg',
    imageAlt: 'Machine learning evaluation pipeline preview',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    status: 'Editable Template',
    overview:
      'Placeholder project overview: A structured machine learning workflow from exploratory data preprocessing to versioned model serving inside Docker.',
    problemStatement:
      'Notebook-only ML prototypes are difficult to reproduce, monitor, and integrate into production applications.',
    solution:
      'Packaged preprocessing and inference inside a reproducible Python service with schema checks and containerized deployment.',
    architecture: [
      'Reproducible training & cross-validation pipeline',
      'Serialized model artifacts with input schema validation',
      'Dockerized inference API connected to PostgreSQL logging',
    ],
    keyFeatures: [
      'Consistent feature transformations between training and serving',
      'Automated validation checks before inference',
      'Portable Docker build configuration',
    ],
    challenges: [
      'Eliminating training-serving skew across feature encoders',
      'Keeping container image lightweight for fast startup',
    ],
    screenshots: [
      {
        src: '/images/projects/project-ml.svg',
        caption: 'ML pipeline telemetry preview (placeholder visual)',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'proj-cybersecurity',
    slug: 'api-vulnerability-surface-scanner',
    title: 'API Security & Header Posture Auditor',
    shortDescription:
      'Editable project template for automated security header inspection, endpoint posture checks, and vulnerability reporting.',
    category: 'Cybersecurity',
    technologies: ['Python', 'Network Security', 'Vulnerability Assessment', 'TypeScript'],
    image: '/images/projects/project-security.svg',
    imageAlt: 'Cybersecurity posture analyzer preview',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    status: 'Editable Template',
    overview:
      'Placeholder project overview: An ethical security assessment helper that inspects HTTP security headers, TLS posture, and common misconfigurations in authorized test targets.',
    problemStatement:
      'Web APIs frequently ship with missing security headers, permissive CORS rules, or exposed metadata endpoints.',
    solution:
      'Created a non-intrusive checklist scanner that generates actionable remediation reports mapped to OWASP best practices.',
    architecture: [
      'Non-destructive HTTP inspection engine',
      'Rule evaluator for headers, CORS, and cookie flags',
      'Structured JSON & Markdown remediation report generator',
    ],
    keyFeatures: [
      'Automated OWASP header & CORS audit checks',
      'Clear severity grouping and remediation hints',
      'Zero intrusive exploitation payloads',
    ],
    challenges: [
      'Minimizing false positives across reverse-proxy setups',
      'Presenting technical findings clearly for developers',
    ],
    screenshots: [
      {
        src: '/images/projects/project-security.svg',
        caption: 'Security audit report summary preview (placeholder visual)',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'proj-cloud',
    slug: 'cloud-native-service-blueprint',
    title: 'Containerized Cloud Microservice Blueprint',
    shortDescription:
      'Editable project template demonstrating CI/CD pipelines, Docker multi-stage builds, and cloud-ready observability.',
    category: 'Cloud',
    technologies: ['AWS', 'Docker', 'CI/CD', 'GitHub', 'Node.js'],
    image: '/images/projects/project-cloud.svg',
    imageAlt: 'Cloud architecture blueprint preview',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    status: 'Editable Template',
    overview:
      'Placeholder project overview: A clean reference deployment blueprint pairing containerized backend services with automated CI checks and health probes.',
    problemStatement:
      'Manual deployments often introduce configuration drift and downtime when shipping service updates.',
    solution:
      'Defined reproducible Docker builds, environment-driven configuration, and automated GitHub Actions verification workflows.',
    architecture: [
      'Multi-stage Dockerfile for minimal runtime footprint',
      'GitHub Actions lint, type-check, and build workflow',
      'Health-check and graceful shutdown lifecycle hooks',
    ],
    keyFeatures: [
      '12-factor environment configuration',
      'Automated build verification on pull requests',
      'Clean separation of stateless app tier and data stores',
    ],
    challenges: [
      'Optimizing layer caching for faster CI runs',
      'Designing safe secret handling without committing credentials',
    ],
    screenshots: [
      {
        src: '/images/projects/project-cloud.svg',
        caption: 'Cloud deployment topology preview (placeholder visual)',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'proj-web',
    slug: 'realtime-developer-workspace-ui',
    title: 'High-Performance Developer Workspace UI',
    shortDescription:
      'Editable project template for a responsive, accessible full-stack React & FastAPI web application.',
    category: 'Web Development',
    technologies: ['React', 'Next.js', 'TypeScript', 'FastAPI', 'MongoDB'],
    image: '/images/projects/project-web.svg',
    imageAlt: 'Modern developer web application preview',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    status: 'Editable Template',
    overview:
      'Placeholder project overview: A modern developer dashboard focusing on keyboard accessibility, route-level code splitting, and crisp API state handling.',
    problemStatement:
      'Data-dense developer tools often suffer from sluggish rendering, bloated JavaScript bundles, and poor mobile usability.',
    solution:
      'Built a lean component architecture with code-split routes, semantic HTML landmarks, and lightweight CSS animations.',
    architecture: [
      'TypeScript frontend with lazy-loaded route modules',
      'Typed REST API client with optimistic UI states',
      'MongoDB persistence layer with indexed queries',
    ],
    keyFeatures: [
      'Responsive desktop-to-mobile layout adaptation',
      'Keyboard-navigable filters and command shortcuts',
      'Reduced-motion and dark-mode native polish',
    ],
    challenges: [
      'Maintaining zero layout shift across async data loads',
      'Keeping bundle size small without sacrificing interactivity',
    ],
    screenshots: [
      {
        src: '/images/projects/project-web.svg',
        caption: 'Responsive developer workspace preview (placeholder visual)',
      },
    ],
    isPlaceholder: true,
  },
];
