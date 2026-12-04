import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

// A trash can that stands on the floor line at the origin.
export function TrashCan() {
  return (
    <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
      <path d="M -34 0 L -40 -80 L 40 -80 L 34 0 Z" fill={sceneColors.trash} />
      <line x1="-14" y1="-66" x2="-12" y2="-12" />
      <line x1="0" y1="-66" x2="0" y2="-12" />
      <line x1="14" y1="-66" x2="12" y2="-12" />
      <rect x="-46" y="-94" width="92" height="14" rx="5" fill={sceneColors.wheels} />
    </g>
  );
}
