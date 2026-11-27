import {
  Atom,
  BarChart3,
  Bot,
  Box,
  Braces,
  Brain,
  Cloud,
  CloudCog,
  CloudLightning,
  Code2,
  Cpu,
  Database,
  Eye,
  FileJson,
  Flame,
  GitBranch,
  GitPullRequest,
  Globe,
  Layers,
  Lock,
  MessageSquare,
  Network,
  Plug,
  RefreshCw,
  ScanSearch,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Table,
  Terminal,
  Wand2,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { SkillItem } from '@/types/skill';
import { cn } from '@/utils/helpers';

const skillIcons: Record<string, LucideIcon> = {
  code: Code2,
  cpu: Cpu,
  terminal: Terminal,
  braces: Braces,
  'shield-check': ShieldCheck,
  brain: Brain,
  network: Network,
  'message-square': MessageSquare,
  eye: Eye,
  'bar-chart': BarChart3,
  sparkles: Sparkles,
  wand: Wand2,
  database: Database,
  bot: Bot,
  layers: Layers,
  workflow: Workflow,
  atom: Atom,
  globe: Globe,
  server: Server,
  zap: Zap,
  plug: Plug,
  cloud: Cloud,
  'cloud-cog': CloudCog,
  'cloud-lightning': CloudLightning,
  box: Box,
  'git-branch': GitBranch,
  'git-pull-request': GitPullRequest,
  'refresh-cw': RefreshCw,
  lock: Lock,
  shield: Shield,
  wrench: Wrench,
  scan: ScanSearch,
  table: Table,
  'file-json': FileJson,
  flame: Flame,
};

interface SkillCardProps {
  skill: SkillItem;
  accent: 'purple' | 'cyan' | 'neon';
}

const accentIconBg: Record<SkillCardProps['accent'], string> = {
  purple: 'bg-accent-purple/14 text-[#C4B5FD] border-accent-purple/25',
  cyan: 'bg-accent-cyan/12 text-accent-cyan border-accent-cyan/25',
  neon: 'bg-accent-neon/12 text-accent-neon border-accent-neon/25',
};

export function SkillCard({ skill, accent }: SkillCardProps) {
  const Icon = skillIcons[skill.iconKey] ?? Code2;

  return (
    <div className="glass-panel glass-panel-hover group flex items-start gap-3.5 rounded-2xl p-4">
      <div
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:-translate-y-0.5',
          accentIconBg[accent],
        )}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-sm font-semibold text-ink-primary sm:text-base">
          {skill.name}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
          {skill.summary}
        </p>
      </div>
    </div>
  );
}
