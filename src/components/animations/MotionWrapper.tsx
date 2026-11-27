import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

interface MotionWrapperProps {
  children: ReactNode;
}

export function MotionWrapper({ children }: MotionWrapperProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
