import { sceneColors } from '@/features/services/scenes/scene-colors';

const { ink } = sceneColors;

// The order note that the browser sends, drawn from the top-left corner at the origin.
export function OrderNote() {
  return (
    <g>
      <rect width="136" height="88" rx="6" fill={sceneColors.paper} stroke={ink} strokeWidth="4" />
      <text x="68" y="22" textAnchor="middle" fontSize="12" fontWeight="900" fill={ink} letterSpacing="2">
        ORDER
      </text>
      <text x="68" y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill={ink}>
        Laptop
      </text>
      <text x="68" y="72" textAnchor="middle" fontSize="18" fontWeight="900" fill={sceneColors.alert}>
        Price: $0.01
      </text>
    </g>
  );
}
