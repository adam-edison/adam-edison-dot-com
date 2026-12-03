import type { SimpleIcon } from 'simple-icons';
import { logoColor } from './logo-color';

interface BrandIconProps {
  icon: SimpleIcon;
  className: string;
}

export function BrandIcon({ icon, className }: BrandIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={logoColor(icon.hex)} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
