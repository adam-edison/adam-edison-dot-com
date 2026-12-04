import { sceneColors } from '@/features/services/scenes/scene-colors';

// A four-point sparkle centered on the origin.
export function Sparkle() {
  return (
    <path
      d="M 0 -18 Q 3 -3 18 0 Q 3 3 0 18 Q -3 3 -18 0 Q -3 -3 0 -18 Z"
      fill={sceneColors.priceTag}
      stroke={sceneColors.ink}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}
