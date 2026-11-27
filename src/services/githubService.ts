import { STORAGE_KEYS } from '@/utils/constants';

export interface GithubRepoSummary {
  id: number;
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
  isPlaceholder?: boolean;
}

export interface GithubActivityData {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl?: string;
  profileUrl?: string;
  publicRepos?: number;
  followers?: number;
  languages: string[];
  repos: GithubRepoSummary[];
  source: 'api' | 'cache' | 'fallback';
  statusNote?: string;
}

const CACHE_TTL_MS = 15 * 60 * 1000;

export function getStaticGithubFallback(username: string, statusNote?: string): GithubActivityData {
  return {
    username: username || 'your-github-username',
    displayName: 'Kartik Chaudhary',
    bio: 'Configure githubUsername in src/data/profile.ts to automatically display live repositories and profile details.',
    languages: ['Python', 'TypeScript', 'Java', 'C', 'SQL'],
    repos: [
      {
        id: 1,
        name: 'rag-knowledge-engine (sample)',
        description: 'Placeholder repository card — connects automatically when a GitHub username is configured.',
        language: 'Python',
        stars: 0,
        forks: 0,
        url: '',
        updatedAt: 'Template',
        isPlaceholder: true,
      },
      {
        id: 2,
        name: 'agent-workflow-orchestrator (sample)',
        description: 'Placeholder repository card — showcases LLM tool-calling and backend API structure.',
        language: 'TypeScript',
        stars: 0,
        forks: 0,
        url: '',
        updatedAt: 'Template',
        isPlaceholder: true,
      },
      {
        id: 3,
        name: 'cloud-security-posture-auditor (sample)',
        description: 'Placeholder repository card — automated endpoint header checks and security reporting.',
        language: 'Python',
        stars: 0,
        forks: 0,
        url: '',
        updatedAt: 'Template',
        isPlaceholder: true,
      },
    ],
    source: 'fallback',
    statusNote,
  };
}

interface RawGithubUser {
  login: string;
  name?: string;
  bio?: string;
  avatar_url?: string;
  html_url?: string;
  public_repos?: number;
  followers?: number;
}

interface RawGithubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

export async function fetchGithubActivity(
  username: string,
  signal?: AbortSignal,
): Promise<GithubActivityData> {
  const cleanUsername = username.trim();
  if (!cleanUsername) {
    return getStaticGithubFallback(
      '',
      'GitHub username is not configured yet. Showing static activity preview.',
    );
  }

  const cacheKey = `${STORAGE_KEYS.githubCachePrefix}${cleanUsername.toLowerCase()}`;

  try {
    const cachedRaw = sessionStorage.getItem(cacheKey);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { timestamp: number; data: GithubActivityData };
      if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
        return { ...cached.data, source: 'cache' };
      }
    }
  } catch {
    // Ignore sessionStorage errors (e.g. privacy mode)
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(cleanUsername)}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?sort=updated&per_page=6`,
        {
          headers: { Accept: 'application/vnd.github+json' },
          signal,
        },
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return getStaticGithubFallback(
        cleanUsername,
        `GitHub API unavailable (HTTP ${userRes.status}). Showing static fallback.`,
      );
    }

    const userJson = (await userRes.json()) as RawGithubUser;
    const reposJson = (await reposRes.json()) as RawGithubRepo[];

    const repos: GithubRepoSummary[] = reposJson
      .filter((repo) => !repo.fork)
      .slice(0, 4)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description ?? 'No repository description provided.',
        language: repo.language ?? 'Code',
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        url: repo.html_url,
        updatedAt: new Date(repo.updated_at).toLocaleDateString('en-US', {
          month: 'short',
          year: 'numeric',
        }),
      }));

    const languages = Array.from(
      new Set(reposJson.map((r) => r.language).filter((lang): lang is string => Boolean(lang))),
    ).slice(0, 6);

    const payload: GithubActivityData = {
      username: userJson.login,
      displayName: userJson.name || userJson.login,
      bio: userJson.bio || 'Software Developer & AI Engineer',
      avatarUrl: userJson.avatar_url,
      profileUrl: userJson.html_url,
      publicRepos: userJson.public_repos,
      followers: userJson.followers,
      languages: languages.length > 0 ? languages : ['Python', 'TypeScript'],
      repos,
      source: 'api',
    };

    try {
      sessionStorage.setItem(
        cacheKey,
        JSON.stringify({ timestamp: Date.now(), data: payload }),
      );
    } catch {
      // Ignore storage quota issues
    }

    return payload;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    return getStaticGithubFallback(
      cleanUsername,
      'Could not reach GitHub right now. Showing offline fallback.',
    );
  }
}
