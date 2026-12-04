import { CodeSample } from '@/features/services/components/CodeSample';
import { ExampleStatistics } from '@/features/services/components/ExampleStatistics';
import type { HighlightedProject } from '@/features/services/highlight-project';

interface ExampleProjectSectionProps {
  project: HighlightedProject;
}

export function ExampleProjectSection({ project }: ExampleProjectSectionProps) {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold text-blue-400">Example project: {project.kind}</h2>
      <p className="text-lg text-gray-300 leading-relaxed">{project.summary}</p>
      <ul className="list-disc pl-6 space-y-2 text-gray-300 leading-relaxed">
        {project.changes.map((change) => (
          <li key={change}>{change}</li>
        ))}
      </ul>
      <div className="space-y-6">
        <CodeSample caption="Before" html={project.beforeHtml} />
        <CodeSample caption="After" html={project.afterHtml} />
      </div>
      <ExampleStatistics statistics={project.statistics} />
    </section>
  );
}
