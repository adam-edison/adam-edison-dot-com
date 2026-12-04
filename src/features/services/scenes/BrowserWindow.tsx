import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

// The shopper's browser with the changed price, drawn from the top-left corner at the origin.
export function BrowserWindow() {
  return (
    <g>
      <rect width="250" height="190" rx="12" fill={sceneColors.paper} stroke={ink} strokeWidth="5" />
      <path d="M 2.5 30 L 2.5 14 Q 2.5 2.5 14 2.5 L 236 2.5 Q 247.5 2.5 247.5 14 L 247.5 30 Z" fill="#E5E7EB" />
      <line x1="0" y1="30" x2="250" y2="30" stroke={ink} strokeWidth="4" />
      <circle cx="18" cy="16" r="5" fill={sceneColors.alert} />
      <circle cx="34" cy="16" r="5" fill={sceneColors.pencil} />
      <circle cx="50" cy="16" r="5" fill={sceneColors.success} />
      <rect x="70" y="8" width="160" height="15" rx="7" fill={sceneColors.paper} stroke={ink} strokeWidth="2" />
      <text x="125" y="68" textAnchor="middle" fontSize="18" fontWeight="900" fill={ink}>
        Gaming Laptop
      </text>
      <text x="125" y="104" textAnchor="middle" fontSize="22" fontWeight="900" fill={sceneColors.alert}>
        Price: $0.01
      </text>
      <rect x="75" y="126" width="100" height="36" rx="10" fill="#2563EB" stroke={ink} strokeWidth="4" />
      <text x="125" y="150" textAnchor="middle" fontSize="17" fontWeight="900" fill={sceneColors.paper}>
        Buy
      </text>
      <text x="125" y="220" textAnchor="middle" fontSize="16" fontWeight="800" fill={ink}>
        {"Shopper's browser"}
      </text>
    </g>
  );
}
