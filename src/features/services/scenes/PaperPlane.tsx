import { sceneColors } from '@/features/services/scenes/scene-colors';

// A folded paper airplane centered on the origin, pointing right.
export function PaperPlane() {
  return (
    <g stroke={sceneColors.ink} strokeWidth="3" strokeLinejoin="round">
      <polygon points="-34,-16 38,0 -34,18 -18,0" fill={sceneColors.paper} />
      <polygon points="-18,0 38,0 -24,10" fill="#E5E7EB" />
    </g>
  );
}
