import type { GetStaticProps } from 'next';
import { ExampleProjectSection } from '@/features/services/components/ExampleProjectSection';
import { ServiceOffer } from '@/features/services/components/ServiceOffer';
import { exampleProjects } from '@/features/services/example-projects';
import { highlightProject } from '@/features/services/highlight-project';
import type { HighlightedProject } from '@/features/services/highlight-project';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

interface FixVibeCodedAppsProps {
  projects: HighlightedProject[];
}

export const getStaticProps: GetStaticProps<FixVibeCodedAppsProps> = async () => {
  const projects = await Promise.all(exampleProjects.map(highlightProject));
  return { props: { projects } };
};

export default function FixVibeCodedApps({ projects }: FixVibeCodedAppsProps) {
  return (
    <PageLayout>
      <PageHead
        title="Fix Your Vibe-Coded App - Adam Edison"
        description="I refactor and fix vibe-coded apps for a fixed price per project. See example code before and after, with the bugs fixed and the tests added."
        path="/services/fix-vibe-coded-apps/"
      />
      <div className="max-w-5xl mx-auto space-y-16 md:space-y-24">
        <ServiceOffer />
        <p className="text-lg text-gray-300 leading-relaxed">
          Each example project below is a made-up app. The code and the numbers show the kind of work that a project
          delivers. They do not come from a client project.
        </p>
        {projects.map((project) => (
          <ExampleProjectSection key={project.kind} project={project} />
        ))}
      </div>
    </PageLayout>
  );
}
