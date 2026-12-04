import { sceneColors } from '@/features/services/scenes/scene-colors';

export function ReadingGlasses() {
  return (
    <g fill="none" stroke={sceneColors.paper} strokeWidth="4">
      <circle cx="-20" cy="-228" r="15" />
      <circle cx="20" cy="-228" r="15" />
      <line x1="-5" y1="-228" x2="5" y2="-228" />
    </g>
  );
}
