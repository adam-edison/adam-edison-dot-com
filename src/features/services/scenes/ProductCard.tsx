import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

// A store card for the laptop, drawn from the top-left corner at the origin.
export function ProductCard() {
  return (
    <g>
      <rect width="210" height="190" rx="16" fill={sceneColors.paper} stroke={ink} strokeWidth="5" />
      <text x="105" y="32" textAnchor="middle" fontSize="19" fontWeight="900" fill={ink}>
        Gaming Laptop
      </text>
      <rect x="50" y="44" width="110" height="68" rx="6" fill={sceneColors.laptopScreen} stroke={ink} strokeWidth="4" />
      <path d="M 62 98 L 92 56" stroke={sceneColors.paper} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      <path
        d="M 34 116 L 176 116 L 192 130 L 18 130 Z"
        fill={sceneColors.laptopBase}
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="40" y="142" width="130" height="36" rx="8" fill={sceneColors.priceTag} stroke={ink} strokeWidth="4" />
      <text x="105" y="168" textAnchor="middle" fontSize="22" fontWeight="900" fill={ink}>
        $499.00
      </text>
    </g>
  );
}
