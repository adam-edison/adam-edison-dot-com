import { Code } from 'lucide-react';
import { BrandIcon } from './BrandIcon';
import { brandIcons } from './brand-icons';
import { conceptIcons } from './concept-icons';

interface TechIconProps {
  name: string;
  className?: string;
}

// The technology name appears next to the icon, so screen readers ignore the icon.
export function TechIcon({ name, className = 'w-4 h-4' }: TechIconProps) {
  const fixedSize = `${className} shrink-0`;
  const brandIcon = brandIcons[name];
  if (brandIcon) {
    return <BrandIcon icon={brandIcon} className={fixedSize} />;
  }

  const ConceptIcon = conceptIcons[name] ?? Code;
  return <ConceptIcon className={`${fixedSize} text-blue-300`} aria-hidden="true" />;
}
