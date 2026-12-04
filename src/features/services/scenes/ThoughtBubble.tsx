import { sceneColors } from '@/features/services/scenes/scene-colors';

interface ThoughtBubbleProps {
  text: string;
}

const { ink } = sceneColors;

// A cloud-shaped thought bubble centered on the origin. The small circles trail down and to the right.
export function ThoughtBubble({ text }: ThoughtBubbleProps) {
  return (
    <g fill={sceneColors.paper} stroke={ink} strokeWidth="4">
      <circle cx="78" cy="52" r="9" />
      <circle cx="96" cy="72" r="6" />
      <circle cx="-62" cy="-8" r="30" />
      <circle cx="-22" cy="-24" r="34" />
      <circle cx="26" cy="-22" r="32" />
      <circle cx="62" cy="-4" r="28" />
      <ellipse rx="88" ry="34" cy="10" />
      <ellipse rx="84" ry="30" cy="6" stroke="none" />
      <text y="14" textAnchor="middle" fontSize="22" fontWeight="900" fill={ink} stroke="none">
        {text}
      </text>
    </g>
  );
}
