import { ReadingGlasses } from '@/features/services/scenes/ReadingGlasses';
import { RobotArm } from '@/features/services/scenes/RobotArm';
import { sceneColors } from '@/features/services/scenes/scene-colors';

interface CheckoutRobotProps {
  wearsGlasses?: boolean;
}

const { ink } = sceneColors;

// The robot stands on the floor line at the origin and faces the viewer.
export function CheckoutRobot({ wearsGlasses = false }: CheckoutRobotProps) {
  return (
    <g>
      <RobotArm side="left" />
      <RobotArm side="right" />
      <line x1="0" y1="-265" x2="0" y2="-288" stroke={ink} strokeWidth="5" />
      <circle cx="0" cy="-296" r="10" fill={sceneColors.antenna} stroke={ink} strokeWidth="4" />
      <rect x="-14" y="-182" width="28" height="16" fill={sceneColors.wheels} stroke={ink} strokeWidth="4" />
      <rect
        x="-60"
        y="-265"
        width="120"
        height="88"
        rx="20"
        fill={sceneColors.robotHead}
        stroke={ink}
        strokeWidth="5"
      />
      <rect x="-46" y="-252" width="92" height="60" rx="12" fill={sceneColors.robotScreen} />
      <circle cx="-20" cy="-228" r="8" fill={sceneColors.robotFace} />
      <circle cx="20" cy="-228" r="8" fill={sceneColors.robotFace} />
      <path
        d="M -18 -210 Q 0 -197 18 -210"
        fill="none"
        stroke={sceneColors.robotFace}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {wearsGlasses && <ReadingGlasses />}
      <rect
        x="-70"
        y="-170"
        width="140"
        height="132"
        rx="24"
        fill={sceneColors.robotBody}
        stroke={ink}
        strokeWidth="5"
      />
      <text x="0" y="-146" textAnchor="middle" fontSize="15" fontWeight="900" fill={ink} letterSpacing="2">
        CHECKOUT
      </text>
      <rect x="-40" y="-136" width="80" height="10" rx="5" fill={ink} />
      <rect x="-60" y="-40" width="120" height="26" rx="13" fill={sceneColors.wheels} stroke={ink} strokeWidth="4" />
      <circle cx="-34" cy="-12" r="12" fill={ink} />
      <circle cx="34" cy="-12" r="12" fill={ink} />
    </g>
  );
}
