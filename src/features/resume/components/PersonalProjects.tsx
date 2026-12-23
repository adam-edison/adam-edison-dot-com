import { PersonalProject } from '@/features/resume/resume-data';
import { ProjectDetails } from './ProjectDetails';
import { ResumeSection } from './ResumeSection';
import { TechnologyPills } from './TechnologyPills';

interface PersonalProjectsProps {
  projects: PersonalProject[];
}

export function PersonalProjects({ projects }: PersonalProjectsProps) {
  return (
    <ResumeSection title="Personal Projects">
      <div className="space-y-8">
        {projects.map((project) => (
          <section key={project.name} className="bg-gray-950 border border-gray-800 rounded-lg p-5 md:p-6">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-3">
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              <p className="text-sm text-gray-400 font-mono mt-1 lg:mt-0">{project.period}</p>
            </div>
            <ProjectDetails project={project} />
            <div className="mt-6">
              <TechnologyPills technologies={project.technologies} />
            </div>
          </section>
        ))}
      </div>
    </ResumeSection>
  );
}
