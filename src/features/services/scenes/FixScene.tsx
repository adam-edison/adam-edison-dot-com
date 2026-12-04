import { fixSlide } from '@/features/services/checkout-example';
import { AnimatedGroup } from '@/features/services/scenes/AnimatedGroup';
import { BrowserWindow } from '@/features/services/scenes/BrowserWindow';
import { CheckoutRobot } from '@/features/services/scenes/CheckoutRobot';
import { CrumpledPaper } from '@/features/services/scenes/CrumpledPaper';
import { OrderNote } from '@/features/services/scenes/OrderNote';
import { PaperPlane } from '@/features/services/scenes/PaperPlane';
import { PriceList } from '@/features/services/scenes/PriceList';
import { Receipt } from '@/features/services/scenes/Receipt';
import { SceneFrame } from '@/features/services/scenes/SceneFrame';
import { sceneColors } from '@/features/services/scenes/scene-colors';
import { Sparkle } from '@/features/services/scenes/Sparkle';
import { SpeechBubble } from '@/features/services/scenes/SpeechBubble';
import { StoreOwner } from '@/features/services/scenes/StoreOwner';
import { TrashCan } from '@/features/services/scenes/TrashCan';

// The robot checks its own price list, throws out the changed price, and charges $499. The scene ends at 4.9 seconds.
export function FixScene() {
  return (
    <SceneFrame description={fixSlide.sceneDescription}>
      <g transform="translate(40 140)">
        <BrowserWindow />
      </g>
      <g transform="translate(100 60)">
        <StoreOwner mood="happy" />
      </g>
      <g transform="translate(160 22)">
        <AnimatedGroup animation="sparkle" delaySeconds={4.1}>
          <Sparkle />
        </AnimatedGroup>
      </g>
      <g transform="translate(166 96)">
        <AnimatedGroup animation="sparkle" delaySeconds={4.2}>
          <Sparkle />
        </AnimatedGroup>
      </g>
      <g transform="translate(360 390)">
        <AnimatedGroup animation="wobble" delaySeconds={3.8}>
          <TrashCan />
        </AnimatedGroup>
      </g>
      <g transform="translate(356 290)">
        <AnimatedGroup animation="popIn" delaySeconds={3.75}>
          <CrumpledPaper />
        </AnimatedGroup>
      </g>
      <g transform="translate(640 390)">
        <CheckoutRobot wearsGlasses />
      </g>
      <text x="640" y="428" textAnchor="middle" fontSize="16" fontWeight="800" fill={sceneColors.ink}>
        {"Store's checkout"}
      </text>
      <g transform="translate(640 258)">
        <AnimatedGroup animation="printReceipt" delaySeconds={3.3}>
          <Receipt amount="$499.00" amountColor={sceneColors.success} />
        </AnimatedGroup>
      </g>
      <g transform="translate(530 175)">
        <AnimatedGroup animation="flyPlane" delaySeconds={0.3}>
          <PaperPlane />
        </AnimatedGroup>
      </g>
      <g transform="translate(420 200)">
        <AnimatedGroup animation="popIn" delaySeconds={1.6}>
          <AnimatedGroup animation="toss" delaySeconds={2.9}>
            <OrderNote />
          </AnimatedGroup>
        </AnimatedGroup>
      </g>
      <g transform="translate(410 30)">
        <AnimatedGroup animation="popIn" delaySeconds={1.9}>
          <PriceList />
        </AnimatedGroup>
      </g>
      <g transform="translate(596 16)">
        <AnimatedGroup animation="popIn" delaySeconds={2.4}>
          <SpeechBubble width={196} height={84} tailX={119} tailY={114} lines={['Nice try!', "It's $499."]} />
        </AnimatedGroup>
      </g>
    </SceneFrame>
  );
}
