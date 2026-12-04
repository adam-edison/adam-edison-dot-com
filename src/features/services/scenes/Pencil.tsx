import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

// A pencil with the tip at the origin, drawn along the positive x axis.
export function Pencil() {
  return (
    <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
      <polygon points="0,0 20,-9 20,9" fill={sceneColors.floor} />
      <polygon points="0,0 7,-3 7,3" fill={ink} />
      <rect x="20" y="-9" width="76" height="18" fill={sceneColors.pencil} />
      <rect x="96" y="-9" width="9" height="18" fill={sceneColors.laptopBase} />
      <rect x="105" y="-9" width="14" height="18" rx="4" fill={sceneColors.eraser} />
    </g>
  );
}
