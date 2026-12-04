import { whySlide } from '@/features/services/checkout-example';
import { AnimatedGroup } from '@/features/services/scenes/AnimatedGroup';
import { ApprovedStamp } from '@/features/services/scenes/ApprovedStamp';
import { BrowserWindow } from '@/features/services/scenes/BrowserWindow';
import { CheckoutRobot } from '@/features/services/scenes/CheckoutRobot';
import { OrderNote } from '@/features/services/scenes/OrderNote';
import { PaperPlane } from '@/features/services/scenes/PaperPlane';
import { SceneFrame } from '@/features/services/scenes/SceneFrame';
import { sceneColors } from '@/features/services/scenes/scene-colors';
import { ThoughtBubble } from '@/features/services/scenes/ThoughtBubble';

// The browser throws the changed price to the robot, and the robot approves the price. The scene ends at 3.25 seconds.
export function WhyScene() {
  return (
    <SceneFrame description={whySlide.sceneDescription}>
      <g transform="translate(40 110)">
        <BrowserWindow />
      </g>
      <g transform="translate(640 390)">
        <AnimatedGroup animation="nod" delaySeconds={2.2}>
          <CheckoutRobot />
        </AnimatedGroup>
      </g>
      <text x="640" y="428" textAnchor="middle" fontSize="16" fontWeight="800" fill={sceneColors.ink}>
        {"Store's checkout"}
      </text>
      <g transform="translate(400 250)">
        <AnimatedGroup animation="flyPlane" delaySeconds={0.3}>
          <PaperPlane />
        </AnimatedGroup>
      </g>
      <g transform="translate(330 215)">
        <AnimatedGroup animation="popIn" delaySeconds={1.6}>
          <OrderNote />
        </AnimatedGroup>
      </g>
      <g transform="translate(398 259)">
        <AnimatedGroup animation="stamp" delaySeconds={2.9}>
          <ApprovedStamp />
        </AnimatedGroup>
      </g>
      <g transform="translate(470 80)">
        <AnimatedGroup animation="popIn" delaySeconds={2.3}>
          <ThoughtBubble text="Looks legit!" />
        </AnimatedGroup>
      </g>
    </SceneFrame>
  );
}
