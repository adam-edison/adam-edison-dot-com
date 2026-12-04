import { sceneColors } from '@/features/services/scenes/scene-colors';

const pointCount = 12;
const outerRadius = 50;
const innerRadius = 36;

function starburstPoint(index: number): string {
  const radius = index % 2 === 0 ? outerRadius : innerRadius;
  const angle = (Math.PI * index) / pointCount;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}

const starburstPoints = Array.from({ length: pointCount * 2 }, (_, index) => starburstPoint(index)).join(' ');

// A red comic starburst with the fake price, centered on the origin.
export function PriceSticker() {
  return (
    <g transform="rotate(-10)">
      <polygon
        points={starburstPoints}
        fill={sceneColors.alert}
        stroke={sceneColors.ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <text y="8" textAnchor="middle" fontSize="24" fontWeight="900" fill={sceneColors.paper}>
        $0.01
      </text>
    </g>
  );
}
