import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

// The store's own price list, drawn from the top-left corner at the origin.
export function PriceList() {
  return (
    <g>
      <rect width="168" height="118" rx="8" fill={sceneColors.paper} stroke={ink} strokeWidth="4" />
      <path d="M 2 28 L 2 10 Q 2 2 10 2 L 158 2 Q 166 2 166 10 L 166 28 Z" fill="#2563EB" />
      <line x1="0" y1="28" x2="168" y2="28" stroke={ink} strokeWidth="4" />
      <text x="84" y="21" textAnchor="middle" fontSize="14" fontWeight="900" fill={sceneColors.paper} letterSpacing="2">
        PRICE LIST
      </text>
      <text x="14" y="62" fontSize="16" fontWeight="900" fill={ink}>
        Laptop
      </text>
      <text x="154" y="62" textAnchor="end" fontSize="16" fontWeight="900" fill={sceneColors.success}>
        $499
      </text>
      <text x="14" y="90" fontSize="14" fontWeight="700" fill={ink}>
        Mouse
      </text>
      <text x="154" y="90" textAnchor="end" fontSize="14" fontWeight="700" fill={ink}>
        $25
      </text>
      <text x="14" y="108" fontSize="14" fontWeight="700" fill={ink}>
        Keyboard
      </text>
      <text x="154" y="108" textAnchor="end" fontSize="14" fontWeight="700" fill={ink}>
        $60
      </text>
    </g>
  );
}
