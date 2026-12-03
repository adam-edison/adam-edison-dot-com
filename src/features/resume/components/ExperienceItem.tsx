import { Experience } from '@/features/resume/resume-data';
import { ProjectCard } from './ProjectCard';
import { TechnologyPills } from './TechnologyPills';

interface ExperienceItemProps {
  experience: Experience;
  isLast: boolean;
}

export function ExperienceItem({ experience, isLast }: ExperienceItemProps) {
  return (
    <div className="relative">
      {/* Timeline dot */}
      <div className="absolute left-0 w-3 h-3 bg-blue-400 rounded-full -translate-x-1.5"></div>
      {/* Timeline line */}
      {!isLast && <div className="absolute left-0 top-3 w-0.5 h-full bg-gray-800 -translate-x-0.25"></div>}

      <div className="ml-6 md:ml-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-3">
          <div>
            <h3 className="text-xl font-semibold text-white">{experience.position}</h3>
            <p className="text-lg text-blue-300">{experience.company}</p>
            {experience.detail && <p className="text-sm text-gray-400">{experience.detail}</p>}
          </div>
          <div className="text-sm text-gray-400 mt-1 lg:mt-0">
            <p>{experience.location}</p>
            <p className="font-mono">{experience.period}</p>
          </div>
        </div>

        {experience.about && <p className="text-gray-400 italic mb-6">{experience.about}</p>}

        <div className="space-y-5 mb-6">
          {experience.projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <TechnologyPills technologies={experience.technologies} />
      </div>
    </div>
  );
}
