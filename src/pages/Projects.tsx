import { useEffect } from 'react';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { profile } from '@/data/profile';

export default function Projects() {
  useEffect(() => {
    document.title = `Projects | ${profile.name}`;
    window.scrollTo(0, 0);
  }, []);

  return <ProjectsSection showViewAllButton={false} />;
}
