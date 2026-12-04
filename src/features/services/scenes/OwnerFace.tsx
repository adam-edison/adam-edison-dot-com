import { HappyFace } from '@/features/services/scenes/HappyFace';
import { ShockedFace } from '@/features/services/scenes/ShockedFace';

export type OwnerMood = 'shocked' | 'happy';

interface OwnerFaceProps {
  mood: OwnerMood;
}

export function OwnerFace({ mood }: OwnerFaceProps) {
  return mood === 'shocked' ? <ShockedFace /> : <HappyFace />;
}
