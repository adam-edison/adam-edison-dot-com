import type { ReactNode } from 'react';
import styles from '@/features/services/scenes/scenes.module.css';
import { cn } from '@/shared/utils';

export type SceneAnimation =
  | 'popIn'
  | 'slideInLeft'
  | 'scribble'
  | 'drawLine'
  | 'printReceipt'
  | 'shake'
  | 'dropIn'
  | 'flyPlane'
  | 'stamp'
  | 'toss'
  | 'wobble'
  | 'nod'
  | 'sparkle';

interface AnimatedGroupProps {
  animation: SceneAnimation;
  delaySeconds: number;
  children: ReactNode;
}

// A transform attribute on the same element would conflict with the CSS animation, so the caller positions an outer group.
export function AnimatedGroup({ animation, delaySeconds, children }: AnimatedGroupProps) {
  return (
    <g className={cn(styles.animated, styles[animation])} style={{ animationDelay: `${delaySeconds}s` }}>
      {children}
    </g>
  );
}
