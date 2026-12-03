import { Cloud } from 'lucide-react';
import type { Tool } from '@/features/home/tool-data';
import { BrandIcon } from '@/shared/components/icons/BrandIcon';

interface ToolIconProps {
  tool: Tool;
}

export function ToolIcon({ tool }: ToolIconProps) {
  if (tool.logo) return <BrandIcon icon={tool.logo} className="w-10 h-10 shrink-0" />;

  return <Cloud className="w-10 h-10 shrink-0 text-blue-300" aria-hidden="true" />;
}
