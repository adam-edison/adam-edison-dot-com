import Link from 'next/link';
import { results } from '@/features/home/home-data';

export function Results() {
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Results from my work</h2>
      <ul className="grid md:grid-cols-3 gap-6 mb-6">
        {results.map((result) => (
          <li key={result.company} className="bg-gray-950 border border-gray-800 rounded-lg p-6">
            <p className="text-5xl font-bold text-blue-400 mb-3">{result.value}</p>
            <p className="text-gray-300 leading-relaxed mb-2">{result.description}</p>
            <p className="text-sm text-gray-400">{result.company}</p>
          </li>
        ))}
      </ul>
      <Link href="/resume" className="text-blue-400 hover:text-blue-300 underline">
        Read my resume
      </Link>
    </section>
  );
}
