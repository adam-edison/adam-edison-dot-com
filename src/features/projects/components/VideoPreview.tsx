import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { YouTubePlayer } from './YouTubePlayer';

interface VideoPreviewProps {
  videoId: string;
  title: string;
  image: string;
}

function focusPlayer(player: HTMLIFrameElement | null): void {
  player?.focus();
}

export function VideoPreview({ videoId, title, image }: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) return <YouTubePlayer ref={focusPlayer} videoId={videoId} title={title} autoplay />;

  return (
    <button
      type="button"
      aria-label={`Play ${title}`}
      onClick={() => setIsPlaying(true)}
      className="group relative block w-full aspect-video overflow-hidden rounded-lg border border-gray-800 cursor-pointer"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 1024px"
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/10">
        <span className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-600 group-hover:bg-blue-500 transition-colors">
          <Play className="w-7 h-7 md:w-9 md:h-9 ml-1 fill-white text-white" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
