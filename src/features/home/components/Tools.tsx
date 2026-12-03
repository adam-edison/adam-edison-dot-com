import { ToolIcon } from './ToolIcon';
import type { Tool } from '@/features/home/tool-data';

interface ToolsProps {
  tools: Tool[];
}

export function Tools({ tools }: ToolsProps) {
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Tools I work with</h2>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tools.map((tool) => (
          <li
            key={tool.name}
            className="flex flex-col items-center gap-3 bg-gray-950 border border-gray-800 rounded-lg p-6 text-center text-gray-300"
          >
            <ToolIcon tool={tool} />
            {tool.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
