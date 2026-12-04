import type { ReactNode } from 'react';
import { SceneBackdrop } from '@/features/services/scenes/SceneBackdrop';

interface SceneFrameProps {
  description: string;
  children: ReactNode;
}

// Each scene draws on an 800 by 450 canvas with the floor line at y 390.
export function SceneFrame({ description, children }: SceneFrameProps) {
  return (
    <svg viewBox="0 0 800 450" role="img" aria-label={description} className="block w-full h-auto">
      <SceneBackdrop />
      {children}
    </svg>
  );
}
