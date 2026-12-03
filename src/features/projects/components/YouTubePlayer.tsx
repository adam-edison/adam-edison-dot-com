import type { Ref } from 'react';

interface YouTubePlayerProps {
  videoId: string;
  title: string;
  autoplay?: boolean;
  ref?: Ref<HTMLIFrameElement>;
}

export function YouTubePlayer({ videoId, title, autoplay = false, ref }: YouTubePlayerProps) {
  const videoUrl = `https://www.youtube-nocookie.com/embed/${videoId}`;

  return (
    <iframe
      ref={ref}
      src={autoplay ? `${videoUrl}?autoplay=1` : videoUrl}
      title={title}
      loading="lazy"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      className="w-full aspect-video rounded-lg border border-gray-800"
    />
  );
}
