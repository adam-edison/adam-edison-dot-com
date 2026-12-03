import Link from 'next/link';
import { VideoPreview } from '@/features/projects/components/VideoPreview';
import { gazeMouseGrid } from '@/features/projects/project-data';

export function FeaturedProject() {
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Gaze Mouse Grid</h2>
      <p className="text-lg text-gray-300 leading-relaxed mb-6">{gazeMouseGrid.summary}</p>
      <VideoPreview
        videoId={gazeMouseGrid.videoId}
        title="Gaze Mouse Grid demo video"
        image={gazeMouseGrid.previewImage}
      />
      <p className="mt-6">
        <Link href={`/projects/${gazeMouseGrid.slug}`} className="text-blue-400 hover:text-blue-300 underline">
          Read how I built it
        </Link>
      </p>
    </section>
  );
}
