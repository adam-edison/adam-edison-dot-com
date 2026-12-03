import type { SimpleIcon } from 'simple-icons';
import { siDocker, siGithubactions, siMongodb, siNestjs, siNodedotjs, siPostgresql, siTypescript } from 'simple-icons';
import type { BrandLogo } from '@/shared/components/icons/BrandIcon';

export interface Tool {
  name: string;
  logo?: BrandLogo;
}

function pickLogo({ path, hex }: SimpleIcon): BrandLogo {
  return { path, hex };
}

export const tools: Tool[] = [
  { name: 'Node.js', logo: pickLogo(siNodedotjs) },
  { name: 'TypeScript', logo: pickLogo(siTypescript) },
  { name: 'NestJS', logo: pickLogo(siNestjs) },
  { name: 'AWS' },
  { name: 'PostgreSQL', logo: pickLogo(siPostgresql) },
  { name: 'MongoDB', logo: pickLogo(siMongodb) },
  { name: 'Docker', logo: pickLogo(siDocker) },
  { name: 'GitHub Actions', logo: pickLogo(siGithubactions) }
];
