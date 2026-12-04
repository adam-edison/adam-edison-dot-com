import { sceneColors } from '@/features/services/scenes/scene-colors';

interface SpeechBubbleProps {
  width: number;
  height: number;
  tailX: number;
  tailY: number;
  lines: string[];
}

const { ink } = sceneColors;
const lineHeight = 26;

// A speech bubble drawn from the top-left corner at the origin. The tail points to tailX and tailY.
export function SpeechBubble({ width, height, tailX, tailY, lines }: SpeechBubbleProps) {
  const tailBaseX = width * 0.7;
  const firstLineY = height / 2 - ((lines.length - 1) * lineHeight) / 2 + 8;

  return (
    <g>
      <rect width={width} height={height} rx="20" fill={sceneColors.paper} stroke={ink} strokeWidth="4" />
      <polygon
        points={`${tailBaseX - 14},${height - 4} ${tailBaseX + 14},${height - 4} ${tailX},${tailY}`}
        fill={sceneColors.paper}
      />
      <polyline
        points={`${tailBaseX - 14},${height} ${tailX},${tailY} ${tailBaseX + 14},${height}`}
        fill="none"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {lines.map((line, index) => (
        <text
          key={line}
          x={width / 2}
          y={firstLineY + index * lineHeight}
          textAnchor="middle"
          fontSize="20"
          fontWeight="900"
          fill={ink}
        >
          {line}
        </text>
      ))}
    </g>
  );
}
