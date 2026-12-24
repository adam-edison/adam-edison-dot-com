import Image from 'next/image';
import Link from 'next/link';
import { aboutParagraphs } from '@/features/about/about-data';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

export default function About() {
  return (
    <PageLayout>
      <PageHead
        title="About - Adam Edison"
        description="How Adam Edison went from tech support and teaching music to software engineering."
        path="/about/"
      />
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12 items-start">
        <div className="md:w-3/5 space-y-6 text-gray-300 leading-relaxed">
          <h1 className="text-3xl font-bold text-white">About</h1>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            If you have use for an experienced Senior Full-Stack Engineer with a backend focus,{' '}
            <Link href="/contact" className="text-blue-400 hover:text-blue-300 underline">
              send me a message
            </Link>
            !
          </p>
        </div>
        <Image
          src="/photos/adam-edison-green-trees.webp"
          alt="Adam Edison in front of green trees"
          width={1600}
          height={1200}
          sizes="(max-width: 768px) 100vw, 400px"
          className="w-full md:w-2/5 h-auto rounded-lg"
        />
      </div>
    </PageLayout>
  );
}
