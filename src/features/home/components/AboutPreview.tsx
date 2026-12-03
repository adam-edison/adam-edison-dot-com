import Image from 'next/image';
import Link from 'next/link';
import { hobbies } from '@/features/about/about-data';

export function AboutPreview() {
  return (
    <section className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
      <Image
        src="/photos/adam-edison-green-trees.webp"
        alt="Adam Edison in front of green trees"
        width={1600}
        height={1200}
        sizes="(max-width: 768px) 100vw, 512px"
        className="w-full md:w-1/2 h-auto rounded-lg"
      />
      <div className="md:w-1/2">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">About me</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">{hobbies}</p>
        <Link href="/about" className="text-blue-400 hover:text-blue-300 underline">
          Read my story
        </Link>
      </div>
    </section>
  );
}
