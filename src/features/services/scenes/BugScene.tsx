import { bugSlide } from '@/features/services/checkout-example';
import { AnimatedGroup } from '@/features/services/scenes/AnimatedGroup';
import { CheckoutRobot } from '@/features/services/scenes/CheckoutRobot';
import { Pencil } from '@/features/services/scenes/Pencil';
import { PriceSticker } from '@/features/services/scenes/PriceSticker';
import { ProductCard } from '@/features/services/scenes/ProductCard';
import { Receipt } from '@/features/services/scenes/Receipt';
import { SceneFrame } from '@/features/services/scenes/SceneFrame';
import { sceneColors } from '@/features/services/scenes/scene-colors';
import { SneakyShopper } from '@/features/services/scenes/SneakyShopper';
import { SpeechBubble } from '@/features/services/scenes/SpeechBubble';
import { StoreOwner } from '@/features/services/scenes/StoreOwner';
import { SweatDrop } from '@/features/services/scenes/SweatDrop';

// The shopper scribbles a new price, the robot takes one cent, and the owner panics. The scene ends at 4.3 seconds.
export function BugScene() {
  return (
    <SceneFrame description={bugSlide.sceneDescription}>
      <g transform="translate(40 150)">
        <ProductCard />
      </g>
      <AnimatedGroup animation="drawLine" delaySeconds={1.3}>
        <line x1="86" y1="311" x2="204" y2="311" stroke={sceneColors.alert} strokeWidth="6" strokeLinecap="round" />
      </AnimatedGroup>
      <g transform="translate(370 390)">
        <AnimatedGroup animation="slideInLeft" delaySeconds={0.2}>
          <SneakyShopper />
        </AnimatedGroup>
      </g>
      <g transform="translate(215 300) rotate(-34)">
        <AnimatedGroup animation="slideInLeft" delaySeconds={0.2}>
          <AnimatedGroup animation="scribble" delaySeconds={0.9}>
            <Pencil />
          </AnimatedGroup>
        </AnimatedGroup>
      </g>
      <g transform="translate(232 262)">
        <AnimatedGroup animation="popIn" delaySeconds={1.8}>
          <PriceSticker />
        </AnimatedGroup>
      </g>
      <g transform="translate(640 390)">
        <CheckoutRobot />
      </g>
      <g transform="translate(640 258)">
        <AnimatedGroup animation="printReceipt" delaySeconds={3}>
          <Receipt amount="$0.01" amountColor={sceneColors.alert} />
        </AnimatedGroup>
      </g>
      <g transform="translate(400 40)">
        <AnimatedGroup animation="popIn" delaySeconds={2.4}>
          <SpeechBubble width={200} height={84} tailX={178} tailY={128} lines={['Paid $0.01.', 'Thank you!']} />
        </AnimatedGroup>
      </g>
      <g transform="translate(100 66)">
        <AnimatedGroup animation="shake" delaySeconds={3.6}>
          <StoreOwner mood="shocked" />
        </AnimatedGroup>
      </g>
      <g transform="translate(133 22)">
        <AnimatedGroup animation="dropIn" delaySeconds={3.7}>
          <SweatDrop />
        </AnimatedGroup>
      </g>
    </SceneFrame>
  );
}
