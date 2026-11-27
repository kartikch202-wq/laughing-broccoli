import { useEffect } from 'react';
import { AboutSection } from '@/components/sections/AboutSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ExploringSection } from '@/components/sections/ExploringSection';
import { GithubSection } from '@/components/sections/GithubSection';
import { Hero } from '@/components/sections/Hero';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { profile } from '@/data/profile';

export default function Home() {
  useEffect(() => {
    document.title = `${profile.name} — ${profile.title}`;
  }, []);

  return (
    <>
      <Hero />
      <AboutSection compact />
      <SkillsSection />
      <ExperienceSection compact />
      <ProjectsSection limit={4} showViewAllButton />
      <AchievementsSection compact />
      <GithubSection />
      <ExploringSection />
      <ContactSection />
    </>
  );
}
