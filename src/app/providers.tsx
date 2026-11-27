import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { MotionWrapper } from '@/components/animations/MotionWrapper';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <BrowserRouter>
      <MotionWrapper>{children}</MotionWrapper>
    </BrowserRouter>
  );
}
