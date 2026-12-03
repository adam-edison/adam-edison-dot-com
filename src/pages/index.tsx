import { HomeIntro } from '@/features/home/components/HomeIntro';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

export default function Home() {
  return (
    <PageLayout>
      <PageHead
        title="Adam Edison - Senior Backend Engineer"
        description="Senior Backend Engineer building APIs and microservices with Node.js, TypeScript, NestJS, and AWS. 10+ years in software. Open to new roles."
        path="/"
      />
      <HomeIntro />
    </PageLayout>
  );
}
