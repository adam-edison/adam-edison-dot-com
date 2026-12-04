import {
  bugSlide,
  fixSlide,
  resultsSlideCaption,
  resultsSlideTitle,
  whySlide
} from '@/features/services/checkout-example';
import { ResultsSlide } from '@/features/services/components/ResultsSlide';
import { Slideshow } from '@/features/services/components/Slideshow';
import type { Slide } from '@/features/services/components/Slideshow';
import { BugScene } from '@/features/services/scenes/BugScene';
import { FixScene } from '@/features/services/scenes/FixScene';
import { WhyScene } from '@/features/services/scenes/WhyScene';

const slides: Slide[] = [
  { title: bugSlide.title, caption: bugSlide.caption, visual: <BugScene /> },
  { title: whySlide.title, caption: whySlide.caption, visual: <WhyScene /> },
  { title: fixSlide.title, caption: fixSlide.caption, visual: <FixScene /> },
  { title: resultsSlideTitle, caption: resultsSlideCaption, visual: <ResultsSlide /> }
];

export function CheckoutExample() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold text-blue-400">Example project: Online store checkout</h2>
      <p className="text-lg text-gray-300 leading-relaxed">
        This store is made up. The pictures and the numbers show the kind of work that a project delivers. They do not
        come from a client project.
      </p>
      <Slideshow label="Online store checkout example" slides={slides} />
    </section>
  );
}
