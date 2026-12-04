import { sceneColors } from '@/features/services/scenes/scene-colors';

export function HappyFace() {
  return (
    <g fill="none" stroke={sceneColors.ink} strokeWidth="3" strokeLinecap="round">
      <path d="M -14 -10 Q -9 -16 -4 -10" />
      <path d="M 4 -10 Q 9 -16 14 -10" />
      <path d="M -12 2 Q 0 -4 12 2" strokeWidth="4" />
      <path d="M -10 7 Q 0 16 10 7" />
    </g>
  );
}
