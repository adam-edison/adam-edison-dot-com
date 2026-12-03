import { TechIcon } from '@/shared/components/icons/TechIcon';

interface TechnologyPillsProps {
  technologies: string[];
}

export function TechnologyPills({ technologies }: TechnologyPillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <span
          key={tech}
          className="inline-flex items-center gap-1 px-3 py-1 bg-gray-950 hover:bg-gray-800 rounded-full text-sm transition-colors"
        >
          <TechIcon name={tech} className="w-4 h-4" />
          {tech}
        </span>
      ))}
    </div>
  );
}
