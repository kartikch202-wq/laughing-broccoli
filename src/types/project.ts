export type ProjectCategory =
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Generative AI'
  | 'Web Development'
  | 'Cybersecurity'
  | 'Cloud';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: string;
  overview: string;
  problemStatement: string;
  solution: string;
  architecture: string[];
  keyFeatures: string[];
  challenges: string[];
  screenshots: {
    src: string;
    caption: string;
  }[];
  isPlaceholder?: boolean;
}
