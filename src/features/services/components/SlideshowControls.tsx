import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface SlideshowControlsProps {
  isRotating: boolean;
  activeIndex: number;
  slideCount: number;
  onToggleRotation: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

const buttonClasses =
  'flex items-center justify-center w-11 h-11 rounded-full border border-gray-700 bg-gray-900 text-white hover:bg-gray-800 transition-colors';

export function SlideshowControls({
  isRotating,
  activeIndex,
  slideCount,
  onToggleRotation,
  onPrevious,
  onNext
}: SlideshowControlsProps) {
  const rotationLabel = isRotating ? 'Stop slide rotation' : 'Start slide rotation';
  const RotationIcon = isRotating ? Pause : Play;

  return (
    <div className="flex items-center gap-3 mb-4">
      <button type="button" className={buttonClasses} aria-label={rotationLabel} onClick={onToggleRotation}>
        <RotationIcon className="w-5 h-5" aria-hidden="true" />
      </button>
      <button type="button" className={buttonClasses} aria-label="Previous slide" onClick={onPrevious}>
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>
      <button type="button" className={buttonClasses} aria-label="Next slide" onClick={onNext}>
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>
      <p className="text-gray-400 font-medium" aria-hidden="true">
        {activeIndex + 1} / {slideCount}
      </p>
    </div>
  );
}
