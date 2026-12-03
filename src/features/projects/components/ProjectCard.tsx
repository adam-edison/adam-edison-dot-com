import Link from 'next/link';
import { Project } from '@/features/projects/project-data';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="bg-gray-950 border border-gray-800 rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-3">
        <Link href={`/projects/${project.slug}`} className="text-blue-400 hover:text-blue-300">
          {project.title}
        </Link>
      </h2>
      <p className="text-gray-300 leading-relaxed mb-4">{project.summary}</p>
      <p className="text-sm text-gray-400">{project.technologies.join(' · ')}</p>
    </article>
  );
}
