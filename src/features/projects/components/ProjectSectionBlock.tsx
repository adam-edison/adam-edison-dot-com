import { ProjectSection } from '@/features/projects/project-data';

interface ProjectSectionBlockProps {
  section: ProjectSection;
}

export function ProjectSectionBlock({ section }: ProjectSectionBlockProps) {
  const { heading, paragraphs = [], bullets = [] } = section;

  return (
    <section className="mb-10 text-gray-300 leading-relaxed">
      <h2 className="text-2xl font-bold mb-4 text-blue-400">{heading}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {bullets.length > 0 && (
        <ul className="list-disc pl-6 space-y-2">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
