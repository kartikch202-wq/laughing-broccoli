import { ArrowDownRight, Cpu, Download, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { profile } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || profile.animatedRoles.length <= 1) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setRoleIndex((prev) => (prev + 1) % profile.animatedRoles.length);
      }
    }, 2600);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <Badge tone="neon" className="mb-5">
              <span className="h-2 w-2 rounded-full bg-accent-neon" aria-hidden="true" />
              {profile.availability}
            </Badge>

            <h1 className="font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
              Hey, I&apos;m{' '}
              <span className="gradient-text">{profile.name}.</span>
            </h1>

            <p className="mt-4 font-display text-xl font-semibold text-ink-primary/95 sm:text-2xl lg:text-[26px]">
              {profile.headline}
            </p>

            {/* Animated Role Switcher */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-sm sm:text-base">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Focus //
              </span>
              <span
                key={profile.animatedRoles[roleIndex]}
                aria-live="polite"
                className="inline-flex items-center gap-2 rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-1 font-mono text-sm font-medium text-accent-cyan transition-opacity duration-300"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.animatedRoles[roleIndex]}
              </span>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {profile.shortBio}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('projects')}
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href={profile.resume}
                download
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                onClick={() => scrollToSection('contact')}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </Button>
            </div>

            {/* Minimal Tech Focus Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/8 pt-6 text-xs text-ink-muted">
              <span>Education: B.Tech Graduate &bull; M.Tech Pursuing</span>
              <span>Domains: AI &bull; ML &bull; GenAI &bull; Cloud &bull; Security</span>
            </div>
          </div>

          {/* Right Column: Lightweight SVG + CSS Neural Sphere Visual */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              {/* Subtle Ambient Glow */}
              <div
                aria-hidden="true"
                className="animate-pulse-soft absolute inset-8 rounded-full bg-gradient-to-tr from-accent-purple/25 via-accent-cyan/15 to-transparent blur-2xl"
              />

              {/* Outer Orbital Ring */}
              <div
                aria-hidden="true"
                className="animate-orbit-slow absolute inset-2 rounded-full border border-dashed border-accent-purple/30"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent-purple shadow-glow" />
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-cyan" />
              </div>

              {/* Inner Reverse Orbital Ring */}
              <div
                aria-hidden="true"
                className="animate-orbit-reverse absolute inset-11 rounded-full border border-accent-cyan/25"
              >
                <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-neon" />
              </div>

              {/* Lightweight Neural Constellation SVG */}
              <svg
                viewBox="0 0 240 240"
                className="relative z-10 h-56 w-56 sm:h-64 sm:w-64"
                role="img"
                aria-label="Abstract neural network core illustration"
              >
                <defs>
                  <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                <circle
                  cx="120"
                  cy="120"
                  r="72"
                  fill="rgba(16,18,26,0.85)"
                  stroke="url(#coreGrad)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="48"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />

                {/* Neural edges */}
                <g stroke="rgba(0,217,255,0.35)" strokeWidth="1.2">
                  <line x1="120" y1="68" x2="165" y2="100" />
                  <line x1="165" y1="100" x2="150" y2="155" />
                  <line x1="150" y1="155" x2="90" y2="155" />
                  <line x1="90" y1="155" x2="75" y2="100" />
                  <line x1="75" y1="100" x2="120" y2="68" />
                  <line x1="120" y1="68" x2="120" y2="120" />
                  <line x1="165" y1="100" x2="120" y2="120" />
                  <line x1="150" y1="155" x2="120" y2="120" />
                  <line x1="90" y1="155" x2="120" y2="120" />
                  <line x1="75" y1="100" x2="120" y2="120" />
                </g>

                {/* Neural nodes */}
                <g>
                  <circle cx="120" cy="68" r="4.5" fill="#00D9FF" />
                  <circle cx="165" cy="100" r="4.5" fill="#8B5CF6" />
                  <circle cx="150" cy="155" r="4.5" fill="#B6FF5C" />
                  <circle cx="90" cy="155" r="4.5" fill="#00D9FF" />
                  <circle cx="75" cy="100" r="4.5" fill="#8B5CF6" />
                  <circle cx="120" cy="120" r="8" fill="url(#coreGrad)" />
                </g>

                <text
                  x="120"
                  y="214"
                  textAnchor="middle"
                  fill="#A1A1AA"
                  fontSize="10"
                  fontFamily="monospace"
                  letterSpacing="2"
                >
                  INTELLIGENT SYSTEMS
                </text>
              </svg>

              {/* Floating Lightweight Domain Chips */}
              <div className="animate-float-slow glass-panel absolute left-0 top-8 z-20 flex items-center gap-2 rounded-xl px-3 py-2 text-xs shadow-card">
                <Cpu className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                <span className="font-mono text-ink-primary">GenAI &amp; ML</span>
              </div>

              <div
                className="animate-float-slow glass-panel absolute bottom-8 right-0 z-20 flex items-center gap-2 rounded-xl px-3 py-2 text-xs shadow-card"
                style={{ animationDelay: '1.4s' }}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-accent-neon" aria-hidden="true" />
                <span className="font-mono text-ink-primary">Cloud &amp; Sec</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
