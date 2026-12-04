import { useEffect, useState } from 'react';
import type { FocusEvent, ReactNode } from 'react';
import { SlideshowControls } from '@/features/services/components/SlideshowControls';
import { prefersReducedMotion } from '@/shared/prefersReducedMotion';

export interface Slide {
  title: string;
  caption: string;
  visual: ReactNode;
}

interface SlideshowProps {
  label: string;
  slides: Slide[];
}

// Each scene animation ends within 5 seconds, so 8 seconds leaves time to read the caption.
export const millisecondsPerSlide = 8000;

function nextIndex(index: number, slideCount: number): number {
  return (index + 1) % slideCount;
}

function previousIndex(index: number, slideCount: number): number {
  return (index - 1 + slideCount) % slideCount;
}

// Follows the W3C carousel pattern: https://www.w3.org/WAI/ARIA/apg/patterns/carousel/
export function Slideshow({ label, slides }: SlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [ignoresPause, setIgnoresPause] = useState(false);
  const slideCount = slides.length;
  const isPausedByVisitor = (isHovered || hasFocus) && !ignoresPause;
  const isAdvancing = isRotating && !isPausedByVisitor;

  useEffect(() => {
    if (prefersReducedMotion()) setIsRotating(false);
  }, []);

  useEffect(() => {
    if (!isAdvancing) return;

    const timer = setTimeout(() => setActiveIndex((index) => nextIndex(index, slideCount)), millisecondsPerSlide);
    return () => clearTimeout(timer);
  }, [isAdvancing, activeIndex, slideCount]);

  // A visitor who starts the rotation wants the slides to move right away, even while hovering or focused.
  function startRotation() {
    setIsRotating(true);
    setIgnoresPause(true);
  }

  function stopRotation() {
    setIsRotating(false);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    setIgnoresPause(false);
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (event.currentTarget.contains(event.relatedTarget)) return;

    setHasFocus(false);
    setIgnoresPause(false);
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setHasFocus(true)}
      onBlur={handleBlur}
    >
      <SlideshowControls
        isRotating={isRotating}
        activeIndex={activeIndex}
        slideCount={slideCount}
        onToggleRotation={isRotating ? stopRotation : startRotation}
        onPrevious={() => setActiveIndex((index) => previousIndex(index, slideCount))}
        onNext={() => setActiveIndex((index) => nextIndex(index, slideCount))}
      />
      <div aria-live={isAdvancing ? 'off' : 'polite'}>
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slideCount}`}
            hidden={index !== activeIndex}
            className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"
          >
            <h3 className="text-2xl font-bold text-white mb-2">{slide.title}</h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-4 min-h-[3.5rem]">{slide.caption}</p>
            <div className="overflow-hidden rounded-2xl border-4 border-gray-800">{slide.visual}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
