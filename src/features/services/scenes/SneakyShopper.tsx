import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

// The shopper stands on the floor line at the origin. The left hand reaches toward the item on the left.
export function SneakyShopper() {
  return (
    <g>
      <rect x="-36" y="-26" width="26" height="26" rx="6" fill={ink} />
      <rect x="10" y="-26" width="26" height="26" rx="6" fill={ink} />
      <path
        d="M -56 -22 L -46 -132 Q 0 -160 46 -132 L 56 -22 Z"
        fill={sceneColors.hoodie}
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M -44 -120 L -88 -132" stroke={ink} strokeWidth="20" strokeLinecap="round" />
      <path d="M -44 -120 L -88 -132" stroke={sceneColors.hoodie} strokeWidth="12" strokeLinecap="round" />
      <circle cx="-92" cy="-133" r="11" fill={sceneColors.skin} stroke={ink} strokeWidth="4" />
      <circle cx="0" cy="-182" r="56" fill={sceneColors.hoodie} stroke={ink} strokeWidth="5" />
      <circle cx="0" cy="-178" r="42" fill={sceneColors.skin} stroke={ink} strokeWidth="4" />
      <rect x="-36" y="-198" width="32" height="18" rx="6" fill={ink} />
      <rect x="4" y="-198" width="32" height="18" rx="6" fill={ink} />
      <line x1="-6" y1="-190" x2="6" y2="-190" stroke={ink} strokeWidth="4" />
      <line x1="-34" y1="-212" x2="-10" y2="-206" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <line x1="10" y1="-206" x2="34" y2="-214" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <path
        d="M -24 -160 Q 2 -140 26 -164 Z"
        fill={sceneColors.paper}
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </g>
  );
}
