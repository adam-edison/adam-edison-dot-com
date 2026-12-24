import Image from 'next/image';
import Link from 'next/link';

export function HomeIntro() {
  return (
    <section className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
      <Image
        src="/photos/adam-edison-gray-background.webp"
        alt="Adam Edison"
        width={1600}
        height={1200}
        priority
        sizes="(max-width: 768px) 100vw, 512px"
        className="w-full md:w-1/2 h-auto rounded-lg"
      />
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Adam Edison</h1>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-4">
          Senior Full-Stack Engineer with a backend focus, building APIs and web apps with Node.js, TypeScript, React,
          and AWS. 10+ years in software. Open to new roles.
        </p>
        <p className="text-gray-400 mb-8">Harrisburg, PA</p>
        <Link
          href="/projects"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          See my projects
        </Link>
      </div>
    </section>
  );
}
