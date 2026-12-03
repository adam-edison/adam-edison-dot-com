import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { projects } from '@/features/projects/project-data';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

export default function Projects() {
  return (
    <PageLayout>
      <PageHead title="Projects - Adam Edison" description="Software projects by Adam Edison." path="/projects/" />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Projects</h1>
        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
