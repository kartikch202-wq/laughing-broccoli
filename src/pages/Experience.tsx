import { useEffect } from 'react';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { GithubSection } from '@/components/sections/GithubSection';
import { profile } from '@/data/profile';

export default function Experience() {
  useEffect(() => {
    document.title = `Experience | ${profile.name}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ExperienceSection compact={false} />
      <GithubSection />
    </>
  );
}
