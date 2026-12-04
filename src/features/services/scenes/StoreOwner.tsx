import { useId } from 'react';
import { OwnerFace } from '@/features/services/scenes/OwnerFace';
import type { OwnerMood } from '@/features/services/scenes/OwnerFace';
import { sceneColors } from '@/features/services/scenes/scene-colors';

interface StoreOwnerProps {
  mood: OwnerMood;
}

const { ink } = sceneColors;

// A round portrait of the store owner, centered on the origin, with a label underneath.
export function StoreOwner({ mood }: StoreOwnerProps) {
  const clipPathId = useId();

  return (
    <g>
      <clipPath id={clipPathId}>
        <circle r="46" />
      </clipPath>
      <circle r="46" fill={sceneColors.paper} />
      <g clipPath={`url(#${clipPathId})`}>
        <path d="M -44 50 Q 0 6 44 50 Z" fill={sceneColors.shirt} />
        <path d="M -18 50 L -14 22 L 14 22 L 18 50 Z" fill={sceneColors.apron} />
        <circle cy="-6" r="25" fill={sceneColors.skin} stroke={ink} strokeWidth="3" />
        <path d="M -25 -12 Q -30 -28 -18 -30" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M 25 -12 Q 30 -28 18 -30" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <OwnerFace mood={mood} />
      </g>
      <circle r="46" fill="none" stroke={ink} strokeWidth="5" />
      <text y="70" textAnchor="middle" fontSize="15" fontWeight="800" fill={ink}>
        Store owner
      </text>
    </g>
  );
}
