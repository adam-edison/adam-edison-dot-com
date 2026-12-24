import type { GetStaticProps } from 'next';
import { AboutPreview } from '@/features/home/components/AboutPreview';
import { BouncingGreeting } from '@/features/home/components/BouncingGreeting';
import { ContactPrompt } from '@/features/home/components/ContactPrompt';
import { FadeIn } from '@/features/home/components/FadeIn';
import { FeaturedProject } from '@/features/home/components/FeaturedProject';
import { HomeIntro } from '@/features/home/components/HomeIntro';
import { Statistics } from '@/features/home/components/Statistics';
import { Tools } from '@/features/home/components/Tools';
import { tools } from '@/features/home/tool-data';
import type { Tool } from '@/features/home/tool-data';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

interface HomeProps {
  tools: Tool[];
}

// The browser downloads only the logos in the page data, not the shared logo file.
export const getStaticProps: GetStaticProps<HomeProps> = () => ({ props: { tools } });

export default function Home({ tools }: HomeProps) {
  return (
    <PageLayout>
      <PageHead
        title="Adam Edison - Senior Full-Stack Engineer"
        description="Senior Full-Stack Engineer with a backend focus, building APIs and web apps with Node.js, TypeScript, React, and AWS. 10+ years in software. Open to new roles."
        path="/"
      />
      <BouncingGreeting />
      <HomeIntro />
      <div className="mt-20 md:mt-32 space-y-20 md:space-y-32">
        <FadeIn>
          <FeaturedProject />
        </FadeIn>
        <FadeIn>
          <Statistics />
        </FadeIn>
        <FadeIn>
          <Tools tools={tools} />
        </FadeIn>
        <FadeIn>
          <AboutPreview />
        </FadeIn>
        <FadeIn>
          <ContactPrompt />
        </FadeIn>
      </div>
    </PageLayout>
  );
}
