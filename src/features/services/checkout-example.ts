import type { Statistic } from '@/features/home/home-data';

export interface SlideText {
  title: string;
  caption: string;
  sceneDescription: string;
}

// The checkout app, the scenes, and the numbers are made up.
export const bugSlide: SlideText = {
  title: 'The bug',
  caption:
    'A shopper changed the price in their browser and paid one cent for a $499 laptop. The store said thank you.',
  sceneDescription:
    'A sneaky shopper scribbles over the $499 price tag of a laptop and writes $0.01. The checkout robot says "Paid $0.01. Thank you!" and prints a receipt for one cent. The store owner sweats.'
};

export const whySlide: SlideText = {
  title: 'Why it happened',
  caption:
    "The checkout believed whatever price the shopper's browser sent. Anyone can change what their own browser sends.",
  sceneDescription:
    'The shopper\'s browser folds the price of $0.01 into a paper airplane and throws it to the checkout robot. The robot thinks "Looks legit!" and stamps the note APPROVED.'
};

export const fixSlide: SlideText = {
  title: 'The fix',
  caption: "Now the checkout looks up the real price in the store's own price list. A changed price goes in the trash.",
  sceneDescription:
    'The paper airplane with $0.01 arrives again. The checkout robot checks the store price list, says "Nice try! The laptop is $499.", and throws the note in the trash. The receipt shows $499.00 paid, and the store owner smiles.'
};

export const resultsSlideTitle = 'The results';

export const resultsSlideCaption = 'What this made-up project delivered:';

export const checkoutResults: Statistic[] = [
  { value: '8', label: 'things in the checkout now work the way they should' },
  { value: '31', label: "automatic checks added, so the bugs can't sneak back in" },
  { value: '5', label: 'bugs fixed' },
  { value: '3', label: 'new bugs caught by the checks before any customer saw them' }
];
