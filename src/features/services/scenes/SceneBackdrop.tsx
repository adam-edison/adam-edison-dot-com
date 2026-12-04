import { sceneColors } from '@/features/services/scenes/scene-colors';

export function SceneBackdrop() {
  return (
    <g>
      <rect width="800" height="450" fill={sceneColors.backdrop} />
      <rect y="390" width="800" height="60" fill={sceneColors.floor} />
      <line x1="0" y1="390" x2="800" y2="390" stroke={sceneColors.ink} strokeWidth="4" />
    </g>
  );
}
