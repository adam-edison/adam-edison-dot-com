import { sceneColors } from '@/features/services/scenes/scene-colors';

// A cartoon sweat drop with the point at the origin.
export function SweatDrop() {
  return (
    <path
      d="M 0 0 Q -10 16 -10 22 A 10 10 0 0 0 10 22 Q 10 16 0 0 Z"
      fill={sceneColors.sweat}
      stroke={sceneColors.ink}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}
