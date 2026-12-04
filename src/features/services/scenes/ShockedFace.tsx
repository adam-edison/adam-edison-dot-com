import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

export function ShockedFace() {
  return (
    <g>
      <circle cx="-9" cy="-11" r="6" fill={sceneColors.paper} stroke={ink} strokeWidth="2.5" />
      <circle cx="9" cy="-11" r="6" fill={sceneColors.paper} stroke={ink} strokeWidth="2.5" />
      <circle cx="-9" cy="-11" r="2" fill={ink} />
      <circle cx="9" cy="-11" r="2" fill={ink} />
      <path d="M -12 2 Q 0 -4 12 2" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <ellipse cy="11" rx="5" ry="7" fill={ink} />
    </g>
  );
}
