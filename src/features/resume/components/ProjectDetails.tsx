import { ResumeProject } from '@/features/resume/resume-data';

interface ProjectDetailsProps {
  project: ResumeProject;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <>
      {project.description && <p className="text-gray-300 leading-relaxed mb-3">{project.description}</p>}
      <ul className="space-y-3">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="text-gray-300 flex items-start leading-relaxed">
            <span className="text-blue-400 mr-3" aria-hidden="true">
              ▸
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
