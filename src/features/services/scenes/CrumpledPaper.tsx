import { sceneColors } from '@/features/services/scenes/scene-colors';

// A crumpled ball of paper centered on the origin.
export function CrumpledPaper() {
  return (
    <g stroke={sceneColors.ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <polygon points="-16,-4 -10,-15 2,-17 14,-11 17,2 10,14 -3,17 -14,10" fill={sceneColors.paper} />
      <polyline points="-10,-6 -2,0 -6,9" fill="none" />
      <polyline points="4,-10 6,2 12,6" fill="none" />
      <text y="4" x="-1" textAnchor="middle" fontSize="8" fontWeight="900" fill={sceneColors.alert} stroke="none">
        $0.01
      </text>
    </g>
  );
}
