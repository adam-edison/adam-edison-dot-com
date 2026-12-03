import { PersonalProject } from '@/features/resume/resume-data';
import { ProjectDetails } from './ProjectDetails';
import { TechnologyPills } from './TechnologyPills';

interface PersonalProjectsProps {
  projects: PersonalProject[];
}

export function PersonalProjects({ projects }: PersonalProjectsProps) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold mb-8 text-blue-400">Personal Project</h2>
      {projects.map((project) => (
        <div key={project.name}>
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-3">
            <h3 className="text-xl font-semibold text-white">{project.name}</h3>
            <p className="text-sm text-gray-400 font-mono mt-1">{project.period}</p>
          </div>
          <ProjectDetails project={project} />
          <div className="mt-6">
            <TechnologyPills technologies={project.technologies} />
          </div>
        </div>
      ))}
    </section>
  );
}
