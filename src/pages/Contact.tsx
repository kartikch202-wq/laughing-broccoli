import { useEffect } from 'react';
import { ContactSection } from '@/components/sections/ContactSection';
import { profile } from '@/data/profile';

export default function Contact() {
  useEffect(() => {
    document.title = `Contact | ${profile.name}`;
    window.scrollTo(0, 0);
  }, []);

  return <ContactSection />;
}
