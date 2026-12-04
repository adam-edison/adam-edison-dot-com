import { sceneColors } from '@/features/services/scenes/scene-colors';

// A green rubber stamp mark centered on the origin.
export function ApprovedStamp() {
  return (
    <g transform="rotate(-12)">
      <rect x="-78" y="-22" width="156" height="44" rx="6" fill="none" stroke={sceneColors.success} strokeWidth="5" />
      <text y="9" textAnchor="middle" fontSize="25" fontWeight="900" fill={sceneColors.success} letterSpacing="2">
        APPROVED
      </text>
    </g>
  );
}
