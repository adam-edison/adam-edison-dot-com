import { sceneColors } from '@/features/services/scenes/scene-colors';

interface RobotArmProps {
  side: 'left' | 'right';
}

export function RobotArm({ side }: RobotArmProps) {
  const direction = side === 'left' ? -1 : 1;
  const shoulderX = 66 * direction;
  const handX = 104 * direction;

  return (
    <g>
      <line
        x1={shoulderX}
        y1="-140"
        x2={handX}
        y2="-104"
        stroke={sceneColors.ink}
        strokeWidth="22"
        strokeLinecap="round"
      />
      <line
        x1={shoulderX}
        y1="-140"
        x2={handX}
        y2="-104"
        stroke={sceneColors.robotBody}
        strokeWidth="13"
        strokeLinecap="round"
      />
      <circle cx={handX} cy="-102" r="13" fill={sceneColors.robotHead} stroke={sceneColors.ink} strokeWidth="4" />
    </g>
  );
}
