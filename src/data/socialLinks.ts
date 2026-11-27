import { profile } from '@/data/profile';
import type { SocialLink } from '@/types/experience';

/**
 * CENTRALIZED SOCIAL LINKS
 * ------------------------
 * Automatically reads primary links from `src/data/profile.ts`.
 * You can also add additional platforms (X/Twitter, Kaggle, Hugging Face, etc.) here.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: profile.github,
    handle: profile.githubUsername ? `@${profile.githubUsername}` : 'Configure in profile.ts',
    icon: 'github',
    isPlaceholder: !profile.github,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profile.linkedin,
    handle: profile.linkedin ? profile.name : 'Configure in profile.ts',
    icon: 'linkedin',
    isPlaceholder: !profile.linkedin,
  },
  {
    id: 'email',
    label: 'Email',
    href: profile.email ? `mailto:${profile.email}` : '',
    handle: profile.email || 'Configure in profile.ts',
    icon: 'mail',
    isPlaceholder: !profile.email,
  },
  {
    id: 'portfolio',
    label: 'Website',
    href: profile.portfolio,
    handle: profile.portfolio || 'Configure in profile.ts',
    icon: 'globe',
    isPlaceholder: !profile.portfolio,
  },
];
