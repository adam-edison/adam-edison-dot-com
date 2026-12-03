import { ProjectSectionBlock } from '@/features/projects/components/ProjectSectionBlock';
import { YouTubePlayer } from '@/features/projects/components/YouTubePlayer';
import { gazeMouseGrid } from '@/features/projects/project-data';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

export default function GazeMouseGrid() {
  return (
    <PageLayout>
      <PageHead
        title="Gaze Mouse Grid - Adam Edison"
        description={gazeMouseGrid.summary}
        path="/projects/gaze-mouse-grid/"
      />
      <article className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{gazeMouseGrid.title}</h1>
        <p className="text-lg text-gray-300 leading-relaxed mb-4">{gazeMouseGrid.summary}</p>
        <p className="mb-8">
          <a
            href={gazeMouseGrid.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            See the code on GitHub
          </a>
        </p>
        <div className="mb-10">
          <YouTubePlayer videoId={gazeMouseGrid.videoId} title="Gaze Mouse Grid demo video" />
        </div>
        {gazeMouseGrid.sections.map((section) => (
          <ProjectSectionBlock key={section.heading} section={section} />
        ))}
      </article>
    </PageLayout>
  );
}
