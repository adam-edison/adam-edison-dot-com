import Link from 'next/link';
import { statistics } from '@/features/home/home-data';

export function Statistics() {
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">My experience</h2>
      <ul className="grid md:grid-cols-3 gap-6 mb-6">
        {statistics.map((statistic) => (
          <li key={statistic.label} className="bg-gray-950 border border-gray-800 rounded-lg p-6">
            <p className="text-5xl font-bold text-blue-400 mb-3">{statistic.value}</p>
            <p className="text-gray-300 leading-relaxed">{statistic.label}</p>
          </li>
        ))}
      </ul>
      <Link href="/resume" className="text-blue-400 hover:text-blue-300 underline">
        Read my resume
      </Link>
    </section>
  );
}
