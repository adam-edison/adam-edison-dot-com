import { ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/utils';

interface FadeInProps {
  children: ReactNode;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isBelowScreen(element: HTMLElement): boolean {
  return element.getBoundingClientRect().top > window.innerHeight;
}

export function FadeIn({ children }: FadeInProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;
    if (prefersReducedMotion() || !isBelowScreen(section)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      setIsHidden(false);
      observer.disconnect();
    });

    setIsHidden(true);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className={cn(
        'transition duration-700 motion-reduce:transition-none',
        isHidden && 'opacity-0 translate-y-6 print:opacity-100'
      )}
    >
      {children}
    </div>
  );
}
