import { ResumeProject } from '@/features/resume/resume-data';
import { ProjectDetails } from './ProjectDetails';

interface ProjectCardProps {
  project: ResumeProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <section className="bg-gray-950 border border-gray-800 rounded-lg p-5 md:p-6">
      <h4 className="text-lg font-semibold text-white mb-3">{project.name}</h4>
      <ProjectDetails project={project} />
    </section>
  );
}
