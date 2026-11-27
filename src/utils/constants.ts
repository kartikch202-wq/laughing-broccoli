export const NAV_ITEMS = [
  { label: 'Home', path: '/', sectionId: 'home' },
  { label: 'About', path: '/about', sectionId: 'about' },
  { label: 'Skills', path: '/#skills', sectionId: 'skills' },
  { label: 'Experience', path: '/experience', sectionId: 'experience' },
  { label: 'Projects', path: '/projects', sectionId: 'projects' },
  { label: 'Achievements', path: '/certifications', sectionId: 'achievements' },
  { label: 'Contact', path: '/contact', sectionId: 'contact' },
] as const;

export const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'achievements',
  'github',
  'exploring',
  'contact',
] as const;

export const STORAGE_KEYS = {
  devMode: 'kc_portfolio_dev_mode',
  githubCachePrefix: 'kc_github_cache_v1_',
} as const;
