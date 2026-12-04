import { checkoutResults } from '@/features/services/checkout-example';

const secondsBetweenCards = 0.25;

export function ResultsSlide() {
  return (
    <ul className="grid sm:grid-cols-2 gap-4 bg-amber-100 p-4 sm:p-8">
      {checkoutResults.map((statistic, index) => (
        <li
          key={statistic.label}
          className="bg-white border-4 border-gray-800 rounded-2xl p-5 text-gray-800 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-50 motion-safe:duration-500"
          style={{ animationDelay: `${index * secondsBetweenCards}s`, animationFillMode: 'backwards' }}
        >
          <p className="text-5xl font-black text-green-600 mb-2">{statistic.value}</p>
          <p className="text-lg font-bold leading-snug">{statistic.label}</p>
        </li>
      ))}
    </ul>
  );
}
