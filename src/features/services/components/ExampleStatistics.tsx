import type { Statistic } from '@/features/home/home-data';

interface ExampleStatisticsProps {
  statistics: Statistic[];
}

export function ExampleStatistics({ statistics }: ExampleStatisticsProps) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statistics.map((statistic) => (
        <li key={statistic.label} className="bg-gray-950 border border-gray-800 rounded-lg p-4">
          <p className="text-4xl font-bold text-blue-400 mb-2">{statistic.value}</p>
          <p className="text-gray-300 leading-snug">{statistic.label}</p>
        </li>
      ))}
    </ul>
  );
}
